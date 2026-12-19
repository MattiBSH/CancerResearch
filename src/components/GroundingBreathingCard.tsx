"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Wind } from "lucide-react";

type PhaseId = "inhale" | "hold" | "exhale";

interface PhaseConfig {
  id: PhaseId;
  label: string;
  cue: string;
  durationSec: number;
  ringScale: string;
  innerScale: string;
}

const PHASES: readonly PhaseConfig[] = [
  {
    id: "inhale",
    label: "Inhale",
    cue: "Breathe in slowly through your nose",
    durationSec: 4,
    ringScale: "scale-100",
    innerScale: "scale-100",
  },
  {
    id: "hold",
    label: "Hold",
    cue: "Rest gently for a moment",
    durationSec: 2,
    ringScale: "scale-100",
    innerScale: "scale-100",
  },
  {
    id: "exhale",
    label: "Exhale",
    cue: "Let your breath out unhurried",
    durationSec: 6,
    ringScale: "scale-[0.74]",
    innerScale: "scale-[0.82]",
  },
];

const CYCLE_DURATION_SEC = PHASES.reduce((sum, phase) => sum + phase.durationSec, 0);
const TOTAL_CYCLES = 5;
const TOTAL_DURATION_SEC = CYCLE_DURATION_SEC * TOTAL_CYCLES;

interface CycleState {
  cycleNumber: number;
  phase: PhaseConfig;
  phaseRemainingSec: number;
}

function getCycleState(elapsedSec: number): CycleState {
  const clamped = Math.max(0, Math.min(elapsedSec, TOTAL_DURATION_SEC - 1));
  const cycleIndex = Math.floor(clamped / CYCLE_DURATION_SEC);
  let intoCycle = clamped % CYCLE_DURATION_SEC;

  for (const phase of PHASES) {
    if (intoCycle < phase.durationSec) {
      return {
        cycleNumber: cycleIndex + 1,
        phase,
        phaseRemainingSec: phase.durationSec - intoCycle,
      };
    }
    intoCycle -= phase.durationSec;
  }

  return {
    cycleNumber: TOTAL_CYCLES,
    phase: PHASES[PHASES.length - 1],
    phaseRemainingSec: 1,
  };
}

function usePrefersReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

export function GroundingBreathingCard() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (!isRunning) {
      clearTimer();
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 1;
        if (next >= TOTAL_DURATION_SEC) {
          clearTimer();
          setIsRunning(false);
          setIsComplete(true);
          return TOTAL_DURATION_SEC;
        }
        return next;
      });
    }, 1000);

    return clearTimer;
  }, [isRunning]);

  const handleStart = () => {
    if (isComplete) {
      setElapsedSec(0);
      setIsComplete(false);
    }
    setIsRunning(true);
  };

  const handlePause = () => {
    clearTimer();
    setIsRunning(false);
  };

  const handleReset = () => {
    clearTimer();
    setIsRunning(false);
    setIsComplete(false);
    setElapsedSec(0);
  };

  const { cycleNumber, phase, phaseRemainingSec } = getCycleState(elapsedSec);
  const hasStarted = elapsedSec > 0 && !isComplete;
  const progressPercent = Math.round((elapsedSec / TOTAL_DURATION_SEC) * 100);
  const remainingTotalSec = Math.max(0, TOTAL_DURATION_SEC - elapsedSec);

  const activeScaleClass =
    prefersReducedMotion || !isRunning ? "scale-[0.86]" : phase.ringScale;
  const activeInnerScaleClass =
    prefersReducedMotion || !isRunning ? "scale-[0.92]" : phase.innerScale;

  const transitionStyle =
    prefersReducedMotion || !isRunning
      ? { transitionDuration: "300ms" }
      : { transitionDuration: `${phase.durationSec * 1000}ms` };

  const statusHeading = isComplete
    ? "Pause complete"
    : isRunning
      ? phase.label
      : hasStarted
        ? "Paused"
        : "Ready when you are";

  const statusSubtext = isComplete
    ? "Take a moment before returning to the page, or reset whenever you would like another minute."
    : isRunning
      ? phase.cue
      : hasStarted
        ? `Cycle ${cycleNumber} of ${TOTAL_CYCLES} (${phase.label}). Resume when you feel ready.`
        : "Five slow breaths over one minute: inhale 4 seconds, hold 2 seconds, exhale 6 seconds.";

  return (
    <section
      id="grounding-breath"
      className="scroll-mt-24 no-print rounded-3xl border border-border bg-gradient-to-br from-surface via-surface to-brand-50/60 p-6 shadow-soft sm:p-8"
      aria-labelledby="grounding-breath-heading"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold tracking-wide text-brand-700">
            <Wind className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Optional 1-minute pause</span>
          </div>

          <h2
            id="grounding-breath-heading"
            className="font-serif text-2xl font-bold text-ink sm:text-[1.75rem]"
          >
            A quiet breathing pacer
          </h2>

          <p className="text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
            Medical information can take a lot of focus to read. If you would like a brief pause, you can follow five unhurried breaths here at your own pace. Nothing plays unless you press start.
          </p>

          <dl className="flex flex-wrap gap-x-5 gap-y-1.5 pt-1 text-xs text-ink-muted">
            <div className="flex items-center gap-1.5">
              <dt className="font-semibold text-ink">Inhale:</dt>
              <dd>4s</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt className="font-semibold text-ink">Hold:</dt>
              <dd>2s</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt className="font-semibold text-ink">Exhale:</dt>
              <dd>6s</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt className="font-semibold text-ink">Total:</dt>
              <dd>{TOTAL_CYCLES} cycles (60s)</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {isRunning ? (
              <button
                type="button"
                onClick={handlePause}
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
              >
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>Pause</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStart}
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>{hasStarted ? "Resume pause" : "Start 1-minute pause"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleReset}
              disabled={elapsedSec === 0 && !isComplete}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-brand-100 bg-surface/90 px-6 py-5 md:w-72 md:shrink-0">
          <div className="relative flex h-40 w-40 items-center justify-center">
            <div
              aria-hidden="true"
              style={transitionStyle}
              className={`absolute inset-0 rounded-full border border-brand-200 bg-brand-100/60 ease-in-out motion-reduce:transform-none motion-reduce:transition-none ${
                prefersReducedMotion ? "" : `transition-transform ${activeScaleClass}`
              }`}
            />
            <div
              aria-hidden="true"
              style={transitionStyle}
              className={`absolute inset-4 rounded-full border border-brand-300/70 bg-brand-50/90 ease-in-out motion-reduce:transform-none motion-reduce:transition-none ${
                prefersReducedMotion ? "" : `transition-transform ${activeInnerScaleClass}`
              }`}
            />
            <div
              className="relative z-10 flex flex-col items-center text-center"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="font-serif text-lg font-bold text-brand-900">
                {isComplete ? "Done" : isRunning ? phase.label : hasStarted ? phase.label : "Breathe"}
              </span>
              <span className="mt-0.5 text-xs font-medium text-brand-700">
                {isComplete
                  ? "5 of 5 cycles"
                  : isRunning
                    ? `${phaseRemainingSec}s`
                    : hasStarted
                      ? "Paused"
                      : "60s"}
              </span>
            </div>
          </div>

          <div className="mt-3 w-full space-y-2 text-center">
            <p className="text-xs font-semibold text-ink">{statusHeading}</p>
            <p className="text-xs leading-relaxed text-ink-muted">{statusSubtext}</p>

            <div className="pt-1">
              <div
                className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted"
                role="progressbar"
                aria-label="Breathing exercise progress"
                aria-valuemin={0}
                aria-valuemax={TOTAL_DURATION_SEC}
                aria-valuenow={elapsedSec}
              >
                <div
                  className="h-full rounded-full bg-brand-500 transition-all duration-300 motion-reduce:transition-none"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-ink-muted">
                <span>
                  {isComplete
                    ? "Completed"
                    : hasStarted || isRunning
                      ? `Cycle ${cycleNumber} of ${TOTAL_CYCLES}`
                      : `0 of ${TOTAL_CYCLES} cycles`}
                </span>
                <span>{remainingTotalSec}s left</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
