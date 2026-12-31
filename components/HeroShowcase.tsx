"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Check,
  FileText,
  Hand,
  MousePointer2,
  MoveUpRight,
  Square,
  Table2,
  Type,
} from "lucide-react";

type ViewMode = "doc" | "both" | "canvas";

const TOOL_CALLS = [
  { tool: "createRectangle", detail: "Browser" },
  { tool: "createRectangle", detail: "Next.js 16" },
  { tool: "createArrow", detail: "Browser → Next.js" },
  { tool: "createRectangle", detail: "Authentication" },
  { tool: "createRectangle", detail: "Gemini" },
  { tool: "createArrow ×2", detail: "Next.js → Auth, Gemini" },
  { tool: "createRectangle", detail: "tldraw sync" },
  { tool: "createRectangle", detail: "Supabase Realtime" },
  { tool: "createArrow ×2", detail: "Next.js → sync, Realtime" },
  { tool: "createRectangle ×2", detail: "Prisma, Supabase" },
  { tool: "createEntityTable ×3", detail: "Workspace, Doc, Canvas" },
];

const TABLES = [
  {
    name: "Workspace",
    fields: [
      { col: "id", type: "String", key: "PK" },
      { col: "name", type: "String" },
      { col: "status", type: "Enum" },
      { col: "shareToken", type: "String?" },
    ],
  },
  {
    name: "Doc",
    fields: [
      { col: "id", type: "String", key: "PK" },
      { col: "workspaceId", type: "String", key: "FK" },
      { col: "content", type: "Json" },
      { col: "yjsState", type: "Bytes" },
    ],
  },
  {
    name: "Canvas",
    fields: [
      { col: "id", type: "String", key: "PK" },
      { col: "workspaceId", type: "String", key: "FK" },
      { col: "content", type: "Json" },
    ],
  },
];

const CAPTION_BY_MODE: Record<ViewMode, { step: string; text: string }> = {
  canvas: {
    step: "1",
    text: "Type a prompt. Varqzuno draws it, shape by shape.",
  },
  doc: {
    step: "2",
    text: "Switch to Doc. The full architecture spec is already written.",
  },
  both: {
    step: "3",
    text: "Open Doc and Canvas side by side, live with your team.",
  },
};

export default function HeroShowcase() {
  const [mode, setMode] = useState<ViewMode>("canvas");
  const caption = CAPTION_BY_MODE[mode];

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0d0d10] shadow-2xl shadow-black/60 select-none">
      {/* Top workspace bar */}
      <div className="flex h-12 items-center justify-between border-b border-white/8 bg-[#121216] px-4 text-xs">
        <div className="flex items-center gap-2.5">
          <Image
            src="/icons/varqzuno-mark-on-dark.svg"
            alt="Varqzuno"
            width={22}
            height={22}
            className="size-5 shrink-0"
          />
          <span className="font-medium text-foreground">Varqzuno</span>
          <span className="text-muted-foreground/60">/</span>
          <span className="text-muted-foreground">Launch plan</span>
        </div>

        {/* Mode toggle */}
        <div className="hidden items-center gap-1 rounded-lg border border-white/8 bg-black/30 p-0.5 sm:flex">
          {(["doc", "both", "canvas"] as ViewMode[]).map((tab) => {
            const active = mode === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setMode(tab)}
                className={`rounded-md px-3.5 py-1 text-xs font-medium capitalize transition-colors ${
                  active
                    ? "bg-white/10 text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}>
                {tab}
              </button>
            );
          })}
        </div>

        {/* Collaborators & Share */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center -space-x-1.5 sm:flex">
            <span className="flex size-6 items-center justify-center rounded-full border border-[#121216] bg-[#1a1a1f] p-0.5">
              <Image
                src="/icons/varqzuno-mark-on-dark.svg"
                alt="Varqzuno Agent"
                width={16}
                height={16}
                className="size-3.5"
              />
            </span>
            <span className="flex size-6 items-center justify-center rounded-full border border-[#121216] bg-sky-500/90 text-[10px] font-semibold text-white">
              Y
            </span>
            <span className="flex size-6 items-center justify-center rounded-full border border-[#121216] bg-emerald-500/90 text-[10px] font-semibold text-white">
              A
            </span>
            <span className="flex size-6 items-center justify-center rounded-full border border-[#121216] bg-violet-500/90 text-[10px] font-semibold text-white">
              S
            </span>
          </div>
          <span className="rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
            Share
          </span>
        </div>
      </div>

      {/* Main split pane */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] xl:grid-cols-[1fr_320px]">
        {/* Left: Canvas / Doc / Both */}
        <div
          className="relative flex min-h-[380px] flex-col overflow-hidden bg-[#0e0e11] md:min-h-[460px] lg:min-h-[500px]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}>
          <div className="flex flex-1">
            {/* Doc panel (shown in doc or both mode) */}
            {(mode === "doc" || mode === "both") && (
              <div
                className={`flex flex-col border-white/8 bg-[#121215]/95 p-5 text-left md:p-7 ${
                  mode === "both"
                    ? "w-full border-r md:w-[44%]"
                    : "mx-auto w-full max-w-2xl"
                }`}>
                <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-wider text-primary uppercase">
                  <FileText className="size-3.5" />
                  <span>Architecture Spec</span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">
                  Launch plan — SaaS Architecture
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                  Varqzuno coordinates your web client, real-time document sync,
                  and collaborative canvas rooms so humans and agents edit the
                  same source of truth.
                </p>

                <div className="mt-5 space-y-3 border-t border-white/8 pt-4 text-xs">
                  <div>
                    <p className="font-medium text-foreground">
                      1. Core Runtime
                    </p>
                    <p className="mt-1 leading-relaxed text-muted-foreground">
                      Next.js 16 App Router handles server actions and auth,
                      while Gemini powers live tool calls directly into the
                      canvas and doc editors.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      2. Real-time Layer
                    </p>
                    <p className="mt-1 leading-relaxed text-muted-foreground">
                      Supabase Realtime synchronizes Yjs document updates and
                      tldraw rooms keep every cursor, shape, and table in sync.
                    </p>
                  </div>
                  <div className="rounded-lg border border-primary/25 bg-primary/8 px-3 py-2 font-mono text-[11px] text-primary">
                    Models: Workspace · Doc · Canvas (PostgreSQL + Prisma)
                  </div>
                </div>
              </div>
            )}

            {/* Canvas panel (shown in canvas or both mode) */}
            {(mode === "canvas" || mode === "both") && (
              <div
                className={`relative flex-1 overflow-hidden p-4 pb-16 md:p-6 md:pb-20 ${
                  mode === "both" ? "hidden md:block" : "block"
                }`}>
                {/* Architecture connectors (desktop) */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
                  viewBox="0 0 800 320"
                  fill="none"
                  preserveAspectRatio="none">
                  {/* Browser -> Next.js */}
                  <path
                    d="M 162 82 L 210 82"
                    stroke="oklch(0.74 0.16 55)"
                    strokeWidth="1.6"
                  />
                  {/* Browser -> Supabase Realtime */}
                  <path
                    d="M 92 110 L 92 192"
                    stroke="oklch(0.74 0.16 55)"
                    strokeWidth="1.6"
                  />
                  {/* Next.js -> Authentication */}
                  <path
                    d="M 332 76 C 365 76, 365 40, 396 40"
                    stroke="oklch(0.74 0.16 55)"
                    strokeWidth="1.6"
                  />
                  {/* Next.js -> Gemini */}
                  <path
                    d="M 332 88 C 365 88, 365 96, 396 96"
                    stroke="oklch(0.74 0.16 55)"
                    strokeWidth="1.6"
                  />
                  {/* Next.js -> tldraw sync */}
                  <path
                    d="M 271 112 L 271 192"
                    stroke="oklch(0.74 0.16 55)"
                    strokeWidth="1.6"
                  />
                  {/* Next.js -> Prisma */}
                  <path
                    d="M 332 104 C 365 104, 370 215, 405 215"
                    stroke="oklch(0.74 0.16 55)"
                    strokeWidth="1.6"
                  />
                  {/* Prisma -> Supabase */}
                  <path
                    d="M 526 215 L 570 215"
                    stroke="oklch(0.74 0.16 55)"
                    strokeWidth="1.6"
                  />
                </svg>

                {/* Diagram nodes */}
                <div className="relative z-10 grid grid-cols-2 gap-3 text-left sm:grid-cols-3 md:h-[235px] md:grid-cols-none md:gap-0">
                  <div className="rounded-lg border border-white/10 bg-[#18181d] px-3.5 py-2.5 md:absolute md:top-10 md:left-4 md:w-36">
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      <span className="size-1.5 rounded-sm bg-primary" />
                      Browser
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      React 19 client
                    </p>
                  </div>

                  <div className="rounded-lg border border-primary/70 bg-[#18181d] px-3.5 py-2.5 shadow-[0_0_24px_-8px_oklch(0.74_0.16_55_/_0.6)] md:absolute md:top-10 md:left-[26%] md:w-40">
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      <span className="size-1.5 rounded-sm bg-primary" />
                      Next.js 16
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      App Router + Actions
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-[#18181d] px-3.5 py-2 md:absolute md:top-2 md:left-[50%] md:w-38">
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      <span className="size-1.5 rounded-sm bg-primary" />
                      Authentication
                    </div>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      Users &amp; orgs
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-[#18181d] px-3.5 py-2.5 md:absolute md:top-16 md:left-[52%] md:w-38">
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      <span className="size-1.5 rounded-sm bg-primary" />
                      Gemini
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      AI SDK tool calls
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-[#18181d] px-3.5 py-2.5 md:absolute md:top-38 md:left-4 md:w-38">
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      <span className="size-1.5 rounded-sm bg-primary" />
                      Supabase Realtime
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      Yjs doc sync
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-[#18181d] px-3.5 py-2.5 md:absolute md:top-38 md:left-[26%] md:w-36">
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      <span className="size-1.5 rounded-sm bg-primary" />
                      tldraw sync
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      Live canvas rooms
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-[#18181d] px-3.5 py-2.5 md:absolute md:top-38 md:left-[51%] md:w-34">
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      <span className="size-1.5 rounded-sm bg-primary" />
                      Prisma
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      Typed ORM
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-[#18181d] px-3.5 py-2.5 md:absolute md:top-38 md:left-[72%] md:w-36">
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      <span className="size-1.5 rounded-sm bg-primary" />
                      Supabase
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      Postgres + Storage
                    </p>
                  </div>
                </div>

                {/* Collaborator cursor */}
                <div className="pointer-events-none hidden items-start gap-0.5 md:absolute md:top-[225px] md:left-[12%] md:flex">
                  <MousePointer2 className="size-3.5 fill-emerald-400 text-emerald-400" />
                  <span className="mt-2 rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] font-semibold text-[#0a0a0c]">
                    Alex
                  </span>
                </div>

                {/* Entity tables row */}
                <div className="relative z-10 mt-6 grid grid-cols-1 gap-4 text-left sm:grid-cols-3 md:mt-8">
                  {TABLES.map((table) => (
                    <div
                      key={table.name}
                      className="overflow-hidden rounded-lg border border-primary/35 bg-[#151519]/95 shadow-lg">
                      <div className="flex items-center gap-1.5 border-b border-white/8 bg-primary/10 px-2.5 py-1.5 text-[11px] font-semibold text-primary">
                        <Table2 className="size-3" />
                        <span>{table.name}</span>
                      </div>
                      <div className="divide-y divide-white/5 px-2.5 py-1 font-mono text-[10px]">
                        {table.fields.map((field) => (
                          <div
                            key={field.col}
                            className="flex items-center justify-between gap-2 py-1">
                            <span className="text-foreground/90">
                              {field.col}
                            </span>
                            <span className="flex items-center gap-1 text-muted-foreground">
                              {field.type}
                              {field.key && (
                                <span
                                  className={`rounded px-1 py-px text-[8px] font-semibold ${
                                    field.key === "PK"
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-sky-500/25 text-sky-300"
                                  }`}>
                                  {field.key}
                                </span>
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Agent cursor */}
                <div className="pointer-events-none hidden items-start gap-0.5 md:absolute md:right-6 md:bottom-20 md:flex">
                  <MousePointer2 className="size-3.5 fill-primary text-primary" />
                  <span className="mt-2 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                    Varqzuno · adding tables...
                  </span>
                </div>

                {/* Canvas toolbar */}
                <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-lg border border-white/10 bg-[#16161b]/95 p-1 text-muted-foreground shadow-lg sm:flex">
                  <span className="rounded p-1.5 hover:bg-white/6">
                    <MousePointer2 className="size-3.5" />
                  </span>
                  <span className="rounded p-1.5 hover:bg-white/6">
                    <Hand className="size-3.5" />
                  </span>
                  <span className="rounded bg-primary/15 p-1.5 text-primary ring-1 ring-primary/40">
                    <Square className="size-3.5" />
                  </span>
                  <span className="rounded p-1.5 hover:bg-white/6">
                    <MoveUpRight className="size-3.5" />
                  </span>
                  <span className="rounded p-1.5 hover:bg-white/6">
                    <Type className="size-3.5" />
                  </span>
                  <span className="rounded p-1.5 hover:bg-white/6">
                    <Table2 className="size-3.5" />
                  </span>
                </div>

                <span className="absolute bottom-4 left-4 hidden font-mono text-[10px] text-muted-foreground/70 sm:block">
                  100%
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Varqzuno Agent panel */}
        <aside className="flex flex-col border-t border-white/8 bg-[#121216] p-4 text-left lg:border-t-0 lg:border-l">
          <div className="flex items-center justify-between border-b border-white/8 pb-3">
            <div className="flex items-center gap-2">
              <Image
                src="/icons/varqzuno-mark-on-dark.svg"
                alt="Varqzuno Agent"
                width={18}
                height={18}
                className="size-4.5"
              />
              <span className="text-xs font-semibold text-foreground">
                Varqzuno Agent
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              <span>working</span>
            </div>
          </div>

          {/* Prompt bubble */}
          <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <p className="font-mono text-[9px] tracking-[0.14em] text-muted-foreground uppercase">
              You
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-foreground">
              Map out our SaaS architecture, then write the spec.
            </p>
          </div>

          {/* Tool calls */}
          <div className="mt-4 flex flex-1 flex-col gap-1.5">
            {TOOL_CALLS.map((item) => (
              <div
                key={`${item.tool}-${item.detail}`}
                className="flex items-center gap-2 rounded-md border border-white/6 bg-black/25 px-2.5 py-1.5 font-mono text-[10px]">
                <span className="flex size-3.5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-2.5" />
                </span>
                <span className="truncate text-primary/90">{item.tool}</span>
                <span className="truncate text-muted-foreground">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Bottom caption pill */}
      <div className="flex justify-center border-t border-white/6 bg-[#0b0b0e] px-4 py-2.5">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141418] px-3.5 py-1 text-xs">
          <span className="font-mono font-semibold text-primary">
            {caption.step}
          </span>
          <span className="text-foreground/90">{caption.text}</span>
        </div>
      </div>
    </div>
  );
}
