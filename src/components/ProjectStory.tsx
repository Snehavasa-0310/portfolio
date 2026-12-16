"use client";

import { motion, MotionConfig } from "motion/react";
import { useState } from "react";
import { lines, type LineId } from "@/data/portfolio";
import { fields } from "./Band";
import { Bullet } from "./Bullet";
import { scenes } from "./scenes";

/** Each project told as one sentence and four pictures. */
export function ProjectStory() {
  // `played` stays false until a visitor picks a project, so the first story is there at load.
  const [{ id, played }, setState] = useState<{ id: LineId; played: boolean }>({
    id: "F",
    played: false,
  });
  const line = lines.find((l) => l.id === id)!;

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="group"
        aria-label="Choose a project"
        className="gutter flex justify-between pt-3 lg:grid lg:grid-cols-5"
      >
        {lines.map((l) => {
          const on = l.id === id;
          return (
            <button
              key={l.id}
              type="button"
              aria-pressed={on}
              onClick={() => setState({ id: l.id, played: true })}
              className={`relative flex cursor-pointer items-center gap-3 pb-4 text-left transition-opacity lg:pr-3 ${
                on ? "" : "lg:opacity-65 lg:hover:opacity-100"
              }`}
            >
              <Bullet id={l.id} size="pick" />
              <span className="leading-tight max-lg:sr-only">
                <span className="block font-semibold">{l.name}</span>
                <span className="block text-sm text-muted">{l.summary}</span>
              </span>
              {on && (
                // A notch that ties the chosen project to the colored stage below.
                <span
                  aria-hidden
                  className="absolute bottom-0 left-6 size-0 -translate-x-1/2 border-x-[12px] border-b-[12px] border-x-transparent lg:left-[1.125rem]"
                  style={{ borderBottomColor: fields[l.id].background }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="py-8 transition-colors duration-300 lg:py-9" style={fields[id]}>
        <div className="gutter">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <h2 aria-live="polite" className="max-w-4xl text-[clamp(1.75rem,3.4vw,2.75rem)]">
              {line.headline}
            </h2>
            <a href={line.href} className="py-1 font-semibold underline underline-offset-4">
              Full details
            </a>
          </div>

          <ol
            key={id}
            className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 lg:mt-8 lg:grid-cols-4 lg:gap-x-9"
          >
            {line.steps.map((step, i) => {
              const Scene = scenes[id][i];
              return (
                <motion.li
                  key={step.title}
                  className="relative"
                  initial={played ? { opacity: 0, y: 28, scale: 0.92 } : false}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22, delay: i * 0.16 }}
                >
                  <div className="relative">
                    <svg
                      viewBox="0 0 260 210"
                      aria-hidden
                      className="block h-auto w-full rounded-3xl bg-black/20"
                    >
                      <Scene />
                    </svg>
                    {i < 3 && (
                      <svg
                        viewBox="0 0 44 44"
                        aria-hidden
                        className="absolute top-1/2 -right-10 z-1 size-11 -translate-y-1/2 max-lg:hidden"
                      >
                        <circle cx={22} cy={22} r={22} fill="#111214" />
                        <path
                          d="M12 22h19M23 13l9 9-9 9"
                          fill="none"
                          stroke="#fff"
                          strokeWidth={4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                  <h3 className="mt-3 text-lg leading-tight tracking-[-0.015em] sm:text-xl">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-1 text-base leading-snug">{step.text}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </MotionConfig>
  );
}
