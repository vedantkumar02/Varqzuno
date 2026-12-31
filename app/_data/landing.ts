import {
  FileText,
  KanbanSquare,
  PenTool,
  type LucideIcon,
} from "lucide-react";

export const HERO = {
  eyebrow: "Early access",
  subtitle:
    "A shared workspace where an AI agent writes and draws alongside you and your team, live. Docs and canvases, in one place.",
  primaryCta: { label: "Start building free", href: "/sign-up" },
  secondaryCta: { label: "See how it works", href: "#how-it-works" },
} as const;

export const AUDIENCES_LABEL = "Built for";

export const AUDIENCES = [
  "Product teams",
  "Founders",
  "Solo builders",
  "Agencies",
  "Consultants",
] as const;

export type FeatureMockId = "canvas" | "docs" | "board";

export interface FeatureItem {
  id: FeatureMockId;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description: string;
  bullets: readonly [string, string, string];
}

export const FEATURES_SECTION = {
  eyebrow: "Surfaces",
  title: "One agent, one workspace, your whole team",
} as const;

export const FEATURES: readonly FeatureItem[] = [
  {
    id: "canvas",
    icon: PenTool,
    eyebrow: "01 / Whiteboard",
    title: "Canvas",
    description:
      "An infinite whiteboard where the agent draws flowcharts, ERDs, architecture diagrams and org charts shape by shape, and edits them in place when you ask.",
    bullets: [
      "Generates flowcharts, ERDs, and system diagrams from a prompt",
      "Refines layout, labels, and connectors in place as you iterate",
      "Real-time multiplayer rooms with shared cursors and zoom",
    ],
  },
  {
    id: "docs",
    icon: FileText,
    eyebrow: "02 / Editor",
    title: "Docs",
    description:
      "A block editor where the agent turns a diagram into a written spec, and rewrites or summarizes sections on command.",
    bullets: [
      "Drafts structured specs directly from your workspace canvas",
      "Rewrites, expands, or summarizes any block on demand",
      "Synced live with your team so everyone reads the latest draft",
    ],
  },
  {
    id: "board",
    icon: KanbanSquare,
    eyebrow: "03 / Organization",
    title: "Team board",
    description:
      "A kanban board of every workspace in your org, with live cursors so teammates can jump in together.",
    bullets: [
      "Tracks every workspace from planning through review and done",
      "Shows active teammates and lets anyone drop right in",
      "Keeps docs, canvases, and status updates under one roof",
    ],
  },
];

export const HOW_IT_WORKS_SECTION = {
  eyebrow: "How it works",
  title: "How it works",
} as const;

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Describe it",
  },
  {
    number: "02",
    title: "Watch the agent draw",
  },
  {
    number: "03",
    title: "Keep iterating together",
  },
] as const;

export const PRICING_SECTION = {
  eyebrow: "Pricing",
  title: "Pricing",
} as const;

export const CLOSING_CTA = {
  title: "Ready to build together?",
  cta: { label: "Start building free", href: "/sign-up" },
} as const;

export const FOOTER = {
  author: "Vedant",
  githubUrl: "https://github.com/vedantkumar02",
} as const;
