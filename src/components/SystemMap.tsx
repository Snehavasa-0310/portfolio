"use client";

import { animate, useReducedMotion, type AnimationPlaybackControls } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { hubs, lines, type HubId, type Line, type LineId, type Stop } from "@/data/portfolio";
import { Bullet, lineColor } from "./Bullet";

type Ride = { line: LineId; stop: number };

/** Turns route corners into an SVG path with rounded bends. */
function routePath(points: Line["route"], radius = 22) {
  return points
    .map(([x, y], i) => {
      const prev = points[i - 1];
      const next = points[i + 1];
      if (!prev) return `M${x} ${y}`;
      if (!next) return `L${x} ${y}`;
      const toward = ([px, py]: [number, number]) => {
        const k = radius / Math.hypot(px - x, py - y);
        return `${x + (px - x) * k} ${y + (py - y) * k}`;
      };
      return `L${toward(prev)} Q${x} ${y} ${toward(next)}`;
    })
    .join(" ");
}

/** Distance along the path to the point closest to a station. */
function distanceTo(path: SVGPathElement, [x, y]: Stop["at"]) {
  const total = path.getTotalLength();
  let best = 0;
  let bestGap = Infinity;
  for (let d = 0; d <= total; d += 2) {
    const p = path.getPointAtLength(d);
    const gap = Math.hypot(p.x - x, p.y - y);
    if (gap < bestGap) [best, bestGap] = [d, gap];
  }
  return best;
}

const lineById = (id: LineId) => lines.find((l) => l.id === id)!;

export function SystemMap() {
  const [ride, setRide] = useState<Ride | null>(null);
  const active = ride && lineById(ride.line);
  const stop = ride && lineById(ride.line).stops[ride.stop];
  const stripLine = active ?? lines[0];

  const board = (line: LineId) => setRide((r) => (r?.line === line ? r : { line, stop: 0 }));

  const openHub = (hub: HubId) => {
    const line = ride && hubs[hub].lines.includes(ride.line) ? ride.line : hubs[hub].lines[0];
    setRide({ line, stop: lineById(line).stops.findIndex((s) => s.hub === hub) });
  };

  return (
    <div>
      <div
        role="group"
        aria-label="Choose a line"
        className="flex justify-between lg:grid lg:grid-cols-5"
      >
        {lines.map((line) => {
          const on = ride?.line === line.id;
          // Phones always show one line's stops, so its button reads as chosen there.
          const onStrip = stripLine.id === line.id;
          return (
            <button
              key={line.id}
              type="button"
              aria-pressed={on}
              onClick={() => board(line.id)}
              className={`flex cursor-pointer items-center gap-3 border-b-4 py-2 text-left transition-opacity lg:pr-3 ${
                onStrip ? "max-lg:border-ink" : "max-lg:border-transparent"
              } ${on ? "lg:border-ink" : "lg:border-transparent"} ${
                ride && !on ? "lg:opacity-60 lg:hover:opacity-100" : ""
              }`}
            >
              <Bullet id={line.id} size="pick" />
              <span className="leading-tight max-lg:sr-only">
                <span className="block font-semibold">{line.name}</span>
                <span className="block text-sm text-muted">{line.summary}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Wide screens: ride the chosen line one stop at a time. */}
      <div className="hidden min-h-16 items-center gap-6 border-t border-rule py-2 lg:flex">
        {ride && active && stop ? (
          <>
            <p aria-live="polite" className="flex-1 text-lg">
              <strong className="font-bold">{stop.name}.</strong> {stop.note}
            </p>
            <a href={active.href} className="font-semibold underline underline-offset-4">
              More on {active.name}
            </a>
            <button
              type="button"
              onClick={() => setRide(null)}
              className="cursor-pointer font-semibold underline underline-offset-4"
            >
              Show all lines
            </button>
            <div className="flex items-center gap-2">
              <StepButton
                label="Previous stop"
                disabled={ride.stop === 0}
                onClick={() => setRide({ ...ride, stop: ride.stop - 1 })}
              >
                ←
              </StepButton>
              <span className="w-14 text-center text-sm tabular-nums">
                {ride.stop + 1} of {active.stops.length}
              </span>
              <StepButton
                label="Next stop"
                disabled={ride.stop === active.stops.length - 1}
                onClick={() => setRide({ ...ride, stop: ride.stop + 1 })}
              >
                →
              </StepButton>
            </div>
          </>
        ) : (
          <p className="text-lg text-muted">
            Pick a line to follow a request through it, or select any station.
          </p>
        )}
      </div>

      <div className="hidden lg:block">
        <Diagram ride={ride} onStop={setRide} onHub={openHub} />
      </div>

      {/* Phones and tablets: the same line as a vertical strip map. */}
      <Strip line={stripLine} />
    </div>
  );
}

function StepButton({
  label,
  children,
  ...props
}: { label: string } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-11 cursor-pointer place-items-center rounded-full bg-ink text-xl text-paper disabled:cursor-default disabled:opacity-25"
      {...props}
    >
      {children}
    </button>
  );
}

function Diagram({
  ride,
  onStop,
  onHub,
}: {
  ride: Ride | null;
  onStop: (ride: Ride) => void;
  onHub: (hub: HubId) => void;
}) {
  const reduced = useReducedMotion();
  const paths = useRef<Partial<Record<LineId, SVGPathElement | null>>>({});
  const trains = useRef<Partial<Record<LineId, SVGCircleElement | null>>>({});
  const progress = useRef<Partial<Record<LineId, number>>>({});

  // On load every train runs its line once. After that, trains only move when asked.
  useEffect(() => {
    const controls: AnimationPlaybackControls[] = [];

    const run = (id: LineId, to: number, duration: number) => {
      const path = paths.current[id];
      const train = trains.current[id];
      if (!path || !train) return;
      const place = (d: number) => {
        progress.current[id] = d;
        const p = path.getPointAtLength(d);
        train.setAttribute("cx", String(p.x));
        train.setAttribute("cy", String(p.y));
      };
      if (reduced) return place(to);
      controls.push(
        animate(progress.current[id] ?? 0, to, { duration, ease: "easeInOut", onUpdate: place }),
      );
    };

    if (ride) {
      const path = paths.current[ride.line];
      if (path) run(ride.line, distanceTo(path, lineById(ride.line).stops[ride.stop].at), 0.9);
    } else {
      for (const { id } of lines) {
        const total = paths.current[id]?.getTotalLength() ?? 0;
        run(id, total, 5);
      }
    }
    return () => controls.forEach((c) => c.stop());
  }, [ride, reduced]);

  const dim = (ids: LineId[]) =>
    `transition-opacity duration-300 ${ride && !ids.includes(ride.line) ? "opacity-15" : ""}`;

  return (
    <svg
      viewBox="0 24 1240 526"
      role="img"
      aria-label="Transit-style map of five systems. FlowDesk, EvitalRx and MediAssist share an access control station. MediAssist and AI Support Desk share retrieval. FlowDesk and AI Support Desk share human approval."
      className="block h-auto w-full"
      fontSize={17}
    >
      {lines.map((line) => (
        <g key={line.id} className={dim([line.id])}>
          <path
            ref={(el) => {
              paths.current[line.id] = el;
            }}
            d={routePath(line.route)}
            fill="none"
            stroke={lineColor(line.id)}
            strokeWidth={15}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {lines.map((line) => {
        const [x, y] = line.route[0];
        return (
          <g key={line.id} className={dim([line.id])}>
            <circle cx={x} cy={y} r={20} fill={lineColor(line.id)} />
            <text
              x={x}
              y={y + 8}
              textAnchor="middle"
              fontSize={23}
              fontWeight={700}
              fill={line.id === "S" ? "#111214" : "#fff"}
            >
              {line.id}
            </text>
            <text
              x={line.nameAt[0]}
              y={line.nameAt[1]}
              fontSize={21}
              fontWeight={700}
              fill="var(--ink)"
            >
              {line.name}
            </text>
            {line.stops.map((s, i) => {
              if (s.hub) return null;
              const [sx, sy] = s.at;
              const label = {
                above: { x: sx, y: sy - 22, textAnchor: "middle" as const },
                below: { x: sx, y: sy + 34, textAnchor: "middle" as const },
                right: { x: sx + 20, y: sy + 14, textAnchor: "start" as const },
              }[s.label ?? "below"];
              return (
                <g
                  key={s.name}
                  onClick={() => onStop({ line: line.id, stop: i })}
                  className="cursor-pointer"
                >
                  <rect x={sx - 55} y={sy - 40} width={110} height={80} fill="transparent" />
                  <circle
                    cx={sx}
                    cy={sy}
                    r={8}
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth={3.5}
                  />
                  <text {...label} fill="var(--ink)">
                    {s.name}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {(Object.keys(hubs) as HubId[]).map((id) => {
        const hub = hubs[id];
        return (
          <g key={id} onClick={() => onHub(id)} className={`cursor-pointer ${dim(hub.lines)}`}>
            <rect
              x={hub.x - 13}
              y={hub.y1 - 13}
              width={26}
              height={hub.y2 - hub.y1 + 26}
              rx={13}
              fill="var(--paper)"
              stroke="var(--ink)"
              strokeWidth={4.5}
            />
            <text x={hub.x} y={hub.labelY} textAnchor="middle" fontWeight={700} fill="var(--ink)">
              {hub.name}
            </text>
          </g>
        );
      })}

      {lines.map((line) => (
        <circle
          key={line.id}
          ref={(el) => {
            trains.current[line.id] = el;
          }}
          cx={line.route[0][0]}
          cy={line.route[0][1]}
          r={11}
          fill={lineColor(line.id)}
          stroke="var(--ink)"
          strokeWidth={5}
          className={`pointer-events-none transition-opacity duration-300 ${
            ride && ride.line !== line.id ? "opacity-0" : ""
          }`}
        />
      ))}
    </svg>
  );
}

function Strip({ line }: { line: Line }) {
  return (
    <div className="pt-6 lg:hidden">
      <h2 className="text-3xl">{line.name}</h2>
      <p className="mt-1 mb-6 text-muted">{line.summary}</p>
      <ol aria-label={`${line.name}, stop by stop`}>
        {line.stops.map((s, i) => {
          const transfers = s.hub ? hubs[s.hub].lines.filter((id) => id !== line.id) : [];
          return (
            <li key={s.name} className="relative flex gap-5 pb-6 pl-1 last:pb-0">
              {i < line.stops.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-3 bottom-[-0.75rem] left-[0.6rem] w-4"
                  style={{ background: lineColor(line.id) }}
                />
              )}
              <span
                aria-hidden
                className={`relative mt-0.5 shrink-0 rounded-full border-ink bg-paper ${
                  s.hub ? "size-7 border-[5px]" : "size-5 border-[3.5px] mx-1"
                }`}
              />
              <div>
                <p className="flex flex-wrap items-center gap-2 font-bold leading-tight">
                  {s.name}
                  {transfers.map((id) => (
                    <Bullet key={id} id={id} size="sm" />
                  ))}
                  {transfers.length > 0 && (
                    <span className="sr-only">
                      Shared with {transfers.map((id) => lineById(id).name).join(" and ")}
                    </span>
                  )}
                </p>
                <p className="mt-1 text-base text-muted">{s.note}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <a
        href={line.href}
        className="mt-6 inline-block py-2 font-semibold underline underline-offset-4"
      >
        More on {line.name}
      </a>
    </div>
  );
}
