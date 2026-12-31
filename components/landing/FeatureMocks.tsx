"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Check, FileText, MousePointer2 } from "lucide-react";
import type { FeatureMockId } from "@/app/_data/landing";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
}

/**
 * CanvasMock choreography (6 steps, 1.3s each):
 * 0: Prompt node only, Agent moves to center slot
 * 1: Varqzuno node pops in + connector 1 draws
 * 2: Agent moves bottom-left, Architecture node pops in + connector 2 draws
 * 3: Agent moves bottom-right, ERD schema node pops in + connector 3 draws
 * 4: All nodes settled, subtle pulse, Agent shows "done"
 * 5: Brief hold before resetting
 */
const CANVAS_CURSOR: Record<number, { className: string; label: string }> = {
  0: { className: "top-[34%] left-[52%]", label: "Agent · creating node..." },
  1: { className: "top-[34%] left-[52%]", label: "Agent · linking..." },
  2: { className: "top-[74%] left-[28%]", label: "Agent · drawing flow..." },
  3: { className: "top-[74%] left-[68%]", label: "Agent · adding ERD..." },
  4: { className: "top-[78%] left-[72%]", label: "Agent · ready" },
  5: { className: "top-[78%] left-[72%]", label: "Agent · ready" },
};

function CanvasMock() {
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(4);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % 6);
    }, 1400);
    return () => window.clearInterval(id);
  }, [reduced]);

  const activeStep = reduced ? 4 : step;
  const showVarqzuno = activeStep >= 1;
  const showArch = activeStep >= 2;
  const showErd = activeStep >= 3;
  const cursor = CANVAS_CURSOR[activeStep];

  return (
    <div
      className="relative isolate h-64 overflow-hidden rounded-xl border border-white/10 bg-[#0e0e11] p-5 shadow-xl shadow-black/40 sm:h-72"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}>
      {/* Connectors draw in sync with each node */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 460 280"
        fill="none"
        preserveAspectRatio="none">
        <path
          d="M 136 86 L 204 86"
          stroke="oklch(0.74 0.16 55)"
          strokeWidth="1.6"
          strokeDasharray="100"
          strokeDashoffset={showVarqzuno ? 0 : 100}
          className="transition-all duration-500 ease-out"
        />
        <path
          d="M 270 112 C 270 144, 155 138, 155 170"
          stroke="oklch(0.74 0.16 55 / 0.8)"
          strokeWidth="1.5"
          strokeDasharray="180"
          strokeDashoffset={showArch ? 0 : 180}
          className="transition-all duration-500 ease-out"
        />
        <path
          d="M 270 112 C 270 144, 345 138, 345 170"
          stroke="oklch(0.74 0.16 55 / 0.8)"
          strokeWidth="1.5"
          strokeDasharray="180"
          strokeDashoffset={showErd ? 0 : 180}
          className="transition-all duration-500 ease-out"
        />
      </svg>

      {/* Nodes */}
      <div className="relative z-10 h-full">
        {/* Step indicator badge */}
        <div className="absolute top-0 left-0 inline-flex items-center gap-1.5 rounded-md border border-white/8 bg-black/40 px-2 py-1 font-mono text-[9px] text-muted-foreground">
          <span
            className={`size-1.5 rounded-full ${
              activeStep < 4 ? "animate-pulse bg-primary" : "bg-emerald-400"
            }`}
          />
          <span>
            {activeStep < 4
              ? `createNode (${Math.min(activeStep + 1, 4)}/4)`
              : "4 shapes drawn"}
          </span>
        </div>

        {/* Always-present Prompt node */}
        <div className="absolute top-11 left-3 w-28 rounded-lg border border-white/10 bg-[#18181d] px-3 py-2 text-left sm:left-6 sm:w-32">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
            <span className="size-1.5 rounded-sm bg-primary" />
            Prompt
          </div>
          <p className="mt-0.5 text-[10px] text-muted-foreground">
            User brief
          </p>
        </div>

        {/* Varqzuno node */}
        <div
          className={`absolute top-11 left-[42%] w-32 rounded-lg border bg-[#18181d] px-3 py-2 text-left transition-[transform,opacity,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-[44%] sm:w-36 ${
            showVarqzuno
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-2 scale-95 opacity-0"
          } ${
            activeStep === 1
              ? "border-primary"
              : "border-white/15"
          }`}>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
            <span className="size-1.5 rounded-sm bg-primary" />
            Varqzuno
          </div>
          <p className="mt-0.5 text-[10px] text-muted-foreground">
            Draws shape by shape
          </p>
        </div>

        {/* Architecture node */}
        <div
          className={`absolute bottom-10 left-[14%] w-32 rounded-lg border bg-[#18181d] px-3 py-2 text-left transition-all duration-500 ease-out sm:left-[18%] ${
            showArch
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-2 scale-90 opacity-0"
          } ${
            activeStep === 2
              ? "border-sky-400 ring-2 ring-sky-400/25"
              : "border-white/10"
          }`}>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
            <span className="size-1.5 rounded-sm bg-sky-400" />
            Architecture
          </div>
          <p className="mt-0.5 text-[10px] text-muted-foreground">
            Services &amp; edges
          </p>
        </div>

        {/* ERD schema node */}
        <div
          className={`absolute right-[8%] bottom-10 w-32 rounded-lg border bg-[#18181d] px-3 py-2 text-left transition-all duration-500 ease-out sm:right-[10%] ${
            showErd
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-2 scale-90 opacity-0"
          } ${
            activeStep === 3
              ? "border-emerald-400 ring-2 ring-emerald-400/25"
              : "border-white/10"
          }`}>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
            <span className="size-1.5 rounded-sm bg-emerald-400" />
            ERD schema
          </div>
          <p className="mt-0.5 text-[10px] text-muted-foreground">
            Tables &amp; keys
          </p>
        </div>

        {/* Synced Agent cursor */}
        <div
          className={`pointer-events-none absolute z-20 flex items-start gap-0.5 transition-[top,left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${cursor.className}`}>
          <MousePointer2 className="size-3.5 fill-primary text-primary" />
          <span className="mt-2 whitespace-nowrap rounded-md bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">
            {cursor.label}
          </span>
        </div>
      </div>
    </div>
  );
}

function DocsMock() {
  return (
    <div className="relative flex h-64 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#111115] p-5 text-left shadow-xl shadow-black/40 sm:h-72 sm:p-6">
      <div className="flex items-center justify-between border-b border-white/8 pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-primary">
          <FileText className="size-3.5 stroke-[1.5]" />
          <span>Product spec</span>
        </div>
        <span className="rounded-md bg-white/6 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
          Drafted from canvas
        </span>
      </div>

      <h4 className="mt-4 text-base font-semibold tracking-tight text-foreground">
        Launch plan: Architecture
      </h4>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        Auth, real-time sync, and AI tool calls share a single typed schema so
        teams move from diagram to spec without drift.
      </p>

      <div className="mt-4 space-y-2 border-t border-white/8 pt-3 text-xs">
        {[
          "Summarize core runtime decisions",
          "List Workspace, Doc, and Canvas tables",
          "Flag open questions for engineering review",
        ].map((line, i) => (
          <div key={line} className="flex items-center gap-2.5">
            <span
              className={`flex size-4 shrink-0 items-center justify-center rounded ${
                i < 2
                  ? "bg-primary/15 text-primary"
                  : "border border-white/15 bg-transparent"
              }`}>
              {i < 2 && <Check className="size-2.5" />}
            </span>
            <span
              className={
                i < 2 ? "text-foreground/85" : "text-muted-foreground"
              }>
              {line}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between rounded-md border border-white/8 bg-black/30 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
        <span className="inline-flex items-center gap-0.5">
          /summarize this section
          <span className="animate-mock-caret inline-block h-3 w-px bg-primary" />
        </span>
        <span className="text-primary">Enter</span>
      </div>
    </div>
  );
}

/**
 * BoardMock choreography (4 steps, 1.7s each):
 * 0: "Launch plan" resting in "In progress"
 * 1: Maya lifts and drags it halfway toward "In review"
 * 2: Drops pixel-perfectly into "In review" below "Design system" (counts update, "API redesign" slides up)
 * 3: Holds in "In review" before smoothly returning
 */
function BoardMock() {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setPhase((prev) => (prev + 1) % 4);
    }, 1700);
    return () => window.clearInterval(id);
  }, [reduced]);

  const activePhase = reduced ? 0 : phase;
  const dragging = activePhase === 1;
  const inReview = activePhase >= 2;

  // Exact GPU-composited transforms matching grid gap-2.5 (10px) and card h-[58px] + gap-2 (8px = 66px)
  const cardTransform =
    activePhase === 0
      ? "translate3d(0px, 0px, 0px) scale(1) rotate(0deg)"
      : dragging
        ? "translate3d(calc(55% + 5px), -6px, 0px) scale(1.04) rotate(-2deg)"
        : "translate3d(calc(100% + 10px), 66px, 0px) scale(1) rotate(0deg)";

  return (
    <div className="relative isolate h-64 overflow-hidden rounded-xl border border-white/10 bg-[#0f0f13] p-4 text-left shadow-xl shadow-black/40 sm:h-72 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-white/8 pb-2.5">
        <span className="text-xs font-semibold text-foreground">
          Workspaces
        </span>
        <span className="rounded-md bg-white/6 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
          5 active
        </span>
      </div>

      {/* 3 columns */}
      <div className="grid grid-cols-3 gap-2.5">
        {/* Planning */}
        <div className="flex flex-col gap-2">
          <div className="flex h-4 items-center justify-between px-0.5 text-[10px] font-medium text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-muted-foreground" />
              <span className="truncate">Planning</span>
            </span>
            <span className="font-mono text-[9px] text-muted-foreground/70">
              2
            </span>
          </div>
          <div className="flex h-[58px] flex-col justify-between rounded-lg border border-white/8 bg-[#15151a] p-2.5">
            <p className="truncate text-[11px] font-medium text-foreground">
              Onboarding flow
            </p>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-muted-foreground">
                Flowchart
              </span>
              <div className="flex -space-x-1">
                <span className="size-3 rounded-full border border-[#15151a] bg-sky-400" />
                <span className="size-3 rounded-full border border-[#15151a] bg-violet-400" />
              </div>
            </div>
          </div>
          <div className="flex h-[58px] flex-col justify-between rounded-lg border border-white/8 bg-[#15151a] p-2.5">
            <p className="truncate text-[11px] font-medium text-foreground">
              Pricing page
            </p>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-muted-foreground">
                Doc
              </span>
              <span className="size-3 rounded-full border border-[#15151a] bg-emerald-400" />
            </div>
          </div>
        </div>

        {/* In progress */}
        <div className="flex flex-col gap-2">
          <div className="flex h-4 items-center justify-between px-0.5 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="truncate">In progress</span>
            </span>
            <span className="font-mono text-[11px] text-muted-foreground/70 tabular-nums">
              {inReview ? 1 : 2}
            </span>
          </div>

          {/* Anchor slot holding the moving "Launch plan" card in exact grid coordinates */}
          <div className="relative h-[58px]">
            {/* Faint dashed slot left behind while dragging */}
            <div
              className={`absolute inset-0 rounded-lg border border-dashed transition-opacity duration-300 ${
                dragging
                  ? "border-primary/30 bg-primary/[0.03] opacity-100"
                  : "border-transparent opacity-0"
              }`}
            />

            {/* Moving "Launch plan" card with Maya cursor attached directly to it */}
            <div
              style={{ transform: cardTransform }}
              className={`relative z-20 flex h-[58px] w-full flex-col justify-between rounded-lg border p-2.5 transition-[transform,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                dragging
                  ? "border-primary bg-[#1d1d24] shadow-xl shadow-black/60"
                  : inReview
                    ? "border-emerald-400/40 bg-[#171b19]"
                    : "border-primary/50 bg-[#1a1a20]"
              }`}>
              <p className="truncate text-[11px] font-medium text-foreground">
                Launch plan
              </p>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-muted-foreground">
                  Canvas + Doc
                </span>
                <div className="flex -space-x-1">
                  <span className="size-3 rounded-full border border-[#1a1a20] bg-primary" />
                  <span className="size-3 rounded-full border border-[#1a1a20] bg-sky-400" />
                </div>
              </div>

              {/* Maya cursor rigidly locked to the card corner */}
              <div className="pointer-events-none absolute -right-1.5 -bottom-4 flex items-start gap-0.5">
                <MousePointer2 className="size-3.5 fill-emerald-400 text-emerald-400" />
                <span className="mt-2 whitespace-nowrap rounded-md bg-emerald-400 px-2 py-0.5 text-[10px] font-medium text-[#0a0a0c]">
                  {dragging ? "Maya · moving..." : "Maya"}
                </span>
              </div>
            </div>
          </div>

          {/* Slides cleanly up into the top slot once Launch plan lands in In review */}
          <div
            style={{
              transform: inReview
                ? "translate3d(0px, -66px, 0px)"
                : "translate3d(0px, 0px, 0px)",
            }}
            className="flex h-[58px] flex-col justify-between rounded-lg border border-white/8 bg-[#15151a] p-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform">
            <p className="truncate text-[11px] font-medium text-foreground">
              API redesign
            </p>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-muted-foreground">
                ERD
              </span>
              <div className="flex -space-x-1">
                <span className="size-3 rounded-full border border-[#15151a] bg-emerald-400" />
                <span className="size-3 rounded-full border border-[#15151a] bg-violet-400" />
              </div>
            </div>
          </div>
        </div>

        {/* In review */}
        <div className="flex flex-col gap-2">
          <div className="flex h-4 items-center justify-between px-0.5 text-[10px] font-medium text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              <span className="truncate">In review</span>
            </span>
            <span className="font-mono text-[9px] text-muted-foreground/70">
              {inReview ? 2 : 1}
            </span>
          </div>
          <div className="flex h-[58px] flex-col justify-between rounded-lg border border-white/8 bg-[#15151a] p-2.5">
            <p className="truncate text-[11px] font-medium text-foreground">
              Design system
            </p>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-muted-foreground">
                Spec
              </span>
              <span className="size-3 rounded-full border border-[#15151a] bg-violet-400" />
            </div>
          </div>

          {/* Exact drop target directly below Design system */}
          <div
            className={`h-[58px] rounded-lg border border-dashed transition-opacity duration-300 ${
              dragging
                ? "border-emerald-400/60 bg-emerald-400/[0.06] opacity-100"
                : "border-transparent opacity-0"
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export function FeatureMock({ id }: { id: FeatureMockId }) {
  if (id === "canvas") return <CanvasMock />;
  if (id === "docs") return <DocsMock />;
  return <BoardMock />;
}
