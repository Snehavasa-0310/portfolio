"use client";

import { motion, MotionConfig } from "motion/react";
import { useState } from "react";
import { lines, type LineId } from "@/data/portfolio";
import { flowIcons } from "./icons";
import { pictures } from "./pictures";

const STEP_SECONDS = 1;

/** Each project as one illustrated flow in everyday words, from start to result. */
export function ProjectFlow() {
  // `run` restarts the moving line when a visitor picks a project or replays it.
  const [{ id, run }, setState] = useState<{ id: LineId; run: number }>({ id: "F", run: 0 });
  const line = lines.find((l) => l.id === id)!;
  const play = (next: LineId) => setState((s) => ({ id: next, run: s.run + 1 }));

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="group"
        aria-label="Choose a project"
        className="mx-auto flex w-fit flex-wrap justify-center gap-1 rounded-[1.75rem] border border-rule bg-soft p-1.5"
      >
        {lines.map((l) => (
          <button
            key={l.id}
            type="button"
            aria-pressed={l.id === id}
            onClick={() => play(l.id)}
            className={`min-h-11 cursor-pointer rounded-full px-4 text-[0.9375rem] font-medium transition-colors duration-300 sm:px-5 ${
              l.id === id ? "glow-button" : "text-ink hover:bg-rule/60"
            }`}
          >
            {l.name}
          </button>
        ))}
      </div>

      <div data-project={id} className="glow-panel mt-6 overflow-clip px-6 py-9 sm:px-10 lg:py-12">
        <div aria-live="polite" className="mx-auto max-w-3xl text-center">
          <h3 className="text-[clamp(1.5rem,2.6vw,2rem)]">{line.headline}</h3>
          <p className="mt-2.5 text-muted sm:text-lg">Think of it like {line.like}</p>
        </div>

        {/* Large screens show two rows of three. Smaller ones swipe sideways. */}
        <ol
          key={`${id}${run}`}
          tabIndex={0}
          aria-label={`How ${line.name} works, step by step`}
          className="-mx-6 mt-8 flex snap-x scroll-px-6 gap-x-20 overflow-x-auto px-6 pb-3 sm:-mx-10 sm:scroll-px-10 sm:px-10 lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-y-24 lg:overflow-visible lg:p-0"
        >
          {line.steps.map((step, i) => {
            const Picture = pictures[id][i];
            const last = i === line.steps.length - 1;
            const arrives = i * STEP_SECONDS;
            return (
              <li key={step.title} className="relative w-56 shrink-0 snap-start sm:w-72 lg:w-auto">
                {i === 3 && <Turn label={line.steps[2].then!} delay={2 * STEP_SECONDS} />}
                <motion.svg
                  viewBox="0 0 320 240"
                  aria-hidden
                  className="block h-auto w-full rounded-2xl bg-linear-to-b font-heading from-(--from) to-(--to)"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ delay: arrives, duration: 0.6, ease: "easeInOut" }}
                >
                  <Picture />
                </motion.svg>
                <p className="mt-3.5 flex items-center gap-2 text-[0.8125rem] font-semibold">
                  <span
                    className={`grid size-6 place-items-center rounded-full ${
                      last ? "bg-(--accent) text-white" : "bg-paper"
                    }`}
                  >
                    {i + 1}
                  </span>
                  {i === 0 && <span className="text-muted">Start</span>}
                  {last && <span className="text-(--accent-text)">Result</span>}
                </p>
                <h4 className="mt-2 text-[1.0625rem] leading-tight font-semibold">{step.title}</h4>
                <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{step.text}</p>
                {step.then && (
                  <Arrow label={step.then} delay={arrives} className={i === 2 ? "lg:hidden" : ""} />
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-6 text-center text-[0.8125rem] text-muted">
          <span className="block font-semibold lg:hidden">Swipe to follow the steps</span>
          Pictures are illustrations, not real screens.
        </p>

        <div className="mt-3 flex flex-wrap justify-center gap-x-8 text-link">
          <button
            type="button"
            onClick={() => play(id)}
            className="min-h-11 cursor-pointer underline-offset-4 hover:underline"
          >
            Play again
          </button>
          <a
            href={line.href}
            className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          >
            See the technical details&nbsp;›
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}

const run = (delay: number, duration: number) => ({ delay, duration, ease: "linear" }) as const;

/** The labeled arrow across the gap to the next picture. A blue line runs along it once. */
function Arrow({ label, delay, className }: { label: string; delay: number; className: string }) {
  return (
    // As tall as the picture (4:3), so the arrow sits level with its middle.
    <div className={`absolute top-0 left-full aspect-4/3 w-full ${className}`}>
      <div className="absolute top-1/2 left-2 w-16">
        <span aria-hidden className="relative block h-0.5 bg-rule">
          <motion.span
            className="absolute inset-0 origin-left bg-(--accent-mid)"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={run(delay + 0.3, STEP_SECONDS - 0.3)}
          />
          <Head className="-top-[0.3125rem] -right-1" delay={delay + STEP_SECONDS - 0.1} />
        </span>
        <span className="mt-2 block text-center text-[0.8125rem] leading-tight text-muted">
          {label}
        </span>
      </div>
    </div>
  );
}

/** Carries the flow from the end of the first row to the start of the second. */
function Turn({ label, delay }: { label: string; delay: number }) {
  const third = STEP_SECONDS / 3;
  const column = "calc((100% - 10rem) / 6)";
  return (
    <div className="absolute bottom-full left-0 my-3 h-18 w-[calc(300%+10rem)] max-lg:hidden">
      <span aria-hidden className="absolute top-0 h-1/2 w-0.5 bg-rule" style={{ right: column }}>
        <motion.span
          className="absolute inset-0 origin-top bg-(--accent-mid)"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={run(delay, third)}
        />
      </span>
      <span
        aria-hidden
        className="absolute top-1/2 h-0.5 bg-rule"
        style={{ left: column, right: column }}
      >
        <motion.span
          className="absolute inset-0 origin-right bg-(--accent-mid)"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={run(delay + third, third)}
        />
      </span>
      <span aria-hidden className="absolute bottom-0 h-1/2 w-0.5 bg-rule" style={{ left: column }}>
        <motion.span
          className="absolute inset-0 origin-top bg-(--accent-mid)"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={run(delay + 2 * third, third)}
        />
        <Head className="-bottom-1 -left-[0.3125rem] rotate-90" delay={delay + STEP_SECONDS} />
      </span>
      <span className="absolute top-1/2 left-1/2 -translate-1/2 bg-soft px-3 text-[0.8125rem] text-muted">
        {label}
      </span>
    </div>
  );
}

function Head({ className, delay }: { className: string; delay: number }) {
  return (
    <svg viewBox="0 0 12 12" className={`absolute size-3 ${className}`}>
      <path d="M2 0l9 6-9 6z" className="fill-rule" />
      <motion.path
        d="M2 0l9 6-9 6z"
        className="fill-(--accent-mid)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay, duration: 0.2 }}
      />
    </svg>
  );
}

/**
 * The same flow as icons only, as a quiet reminder next to a project's results.
 * `onColor` is for use on a tile filled with the project color.
 */
export function MiniFlow({ id, onColor = false }: { id: LineId; onColor?: boolean }) {
  const line = onColor ? "bg-white/50" : "bg-(--accent-mid)";
  const head = onColor ? "fill-white/80" : "fill-(--accent-mid)";
  const node = onColor ? "bg-white/20" : "bg-paper text-(--accent-text)";
  const lastNode = onColor ? "bg-white text-(--accent)" : "bg-(--accent) text-white";
  return (
    <div aria-hidden className="flex items-center gap-2 sm:gap-3">
      {flowIcons[id].map((Icon, i) => (
        <span key={i} className={`flex items-center gap-2 sm:gap-3 ${i ? "flex-1" : ""}`}>
          {i > 0 && (
            <span className={`relative h-0.5 flex-1 ${line}`}>
              <svg viewBox="0 0 12 12" className="absolute -top-[0.3125rem] -right-1 size-3">
                <path d="M2 0l9 6-9 6z" className={head} />
              </svg>
            </span>
          )}
          <span
            className={`grid size-12 place-items-center rounded-full sm:size-14 ${i === 3 ? lastNode : node}`}
          >
            <Icon className="size-5.5 sm:size-6.5" strokeWidth={1.75} />
          </span>
        </span>
      ))}
    </div>
  );
}
