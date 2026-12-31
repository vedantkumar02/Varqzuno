import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AUDIENCES,
  AUDIENCES_LABEL,
  CLOSING_CTA,
  FEATURES,
  FEATURES_SECTION,
  FOOTER,
  HERO,
  HOW_IT_WORKS_SECTION,
  HOW_IT_WORKS_STEPS,
  PRICING_SECTION,
} from "@/app/_data/landing";
import { FeatureMock } from "@/components/landing/FeatureMocks";
import PricingTabs from "@/components/landing/PricingTabs";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="topo-bg flex flex-col items-center justify-center px-6 pt-24 pb-20 text-center md:px-10 md:pt-32 md:pb-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center">
          <div className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-primary"
            />
            <span>{HERO.eyebrow}</span>
          </div>

          <h1 className="max-w-3xl text-4xl leading-[1.06] font-medium tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl">
            Where your team and{" "}
            <span className="text-primary">Varqzuno</span> build together
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {HERO.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" className="h-11 rounded-lg px-6 text-sm" asChild>
              <Link href={HERO.primaryCta.href}>
                {HERO.primaryCta.label}
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 rounded-lg px-6 text-sm"
              asChild>
              <Link href={HERO.secondaryCta.href}>
                {HERO.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Hero product video */}
      <section
        id="product"
        className="mx-auto w-full max-w-6xl px-6 pb-20 md:px-10 md:pb-24">
        <div className="survey-frame scroll-tilt">
          <div className="overflow-hidden rounded-xl border border-white/8 bg-card shadow-2xl shadow-black/50">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/videos/hero-poster.jpg"
              className="block aspect-video w-full object-cover">
              <source src="/videos/hero.webm" type="video/webm" />
              <source src="/videos/hero.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* Who it's for strip */}
      <section className="border-y border-white/8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row md:px-10">
          <span className="font-mono text-xs text-muted-foreground">
            {AUDIENCES_LABEL}
          </span>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-foreground/85">
            {AUDIENCES.map((audience) => (
              <li key={audience} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-1 rotate-45 bg-primary/70"
                />
                <span>{audience}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-primary"
            />
            <span>{FEATURES_SECTION.eyebrow}</span>
          </div>
          <h2 className="text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-balance sm:text-4xl lg:text-5xl">
            {FEATURES_SECTION.title}
          </h2>
        </div>

        <div className="mt-20 space-y-24 md:mt-24 md:space-y-32">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const reversed = index % 2 === 1;

            return (
              <div
                key={feature.id}
                className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
                <div className={reversed ? "md:order-2" : undefined}>
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <Icon className="size-4 stroke-[1.5]" />
                    <span className="font-mono text-xs">{feature.eyebrow}</span>
                  </div>

                  <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-foreground/85">
                    {feature.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 stroke-[1.5] text-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={
                    reversed ? "survey-frame md:order-1" : "survey-frame"
                  }>
                  <FeatureMock id={feature.id} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-t border-white/8 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span
                aria-hidden="true"
                className="size-1.5 rotate-45 bg-primary"
              />
              <span>{HOW_IT_WORKS_SECTION.eyebrow}</span>
            </div>
            <h2 className="text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-balance sm:text-4xl lg:text-5xl">
              {HOW_IT_WORKS_SECTION.title}
            </h2>
          </div>

          <div className="relative mt-16 md:mt-20">
            {/* Desktop hairline dashed route */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-[16.66%] left-[16.66%] hidden border-t border-dashed border-white/15 md:block"
            />
            {/* Mobile hairline dashed route */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-4 left-4 border-l border-dashed border-white/15 md:hidden"
            />

            <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="relative flex items-start gap-5 md:flex-col md:items-center md:gap-0 md:text-center">
                  {/* Flat waypoint marker */}
                  <div className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-md border border-white/12 bg-background font-mono text-xs text-primary tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="mt-1 text-lg font-medium tracking-[-0.01em] text-foreground md:mt-6 md:text-xl">
                    {step.title}
                  </h3>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="border-t border-white/8 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 text-center md:px-10">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-primary"
            />
            <span>{PRICING_SECTION.eyebrow}</span>
          </div>
          <h2 className="text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-balance sm:text-4xl lg:text-5xl">
            {PRICING_SECTION.title}
          </h2>

          <PricingTabs />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="topo-bg flex flex-col items-center justify-center border-t border-white/8 px-6 py-28 text-center md:px-10 md:py-36">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <div className="mb-8 flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-card">
            <Image
              src="/icons/varqzuno-mark-on-dark.svg"
              alt="Varqzuno mascot"
              width={40}
              height={40}
              className="size-10"
            />
          </div>

          <h2 className="text-3xl leading-[1.08] font-medium tracking-[-0.02em] text-balance sm:text-5xl">
            {CLOSING_CTA.title}
          </h2>

          <div className="mt-8">
            <Button size="lg" className="h-11 rounded-lg px-6 text-sm" asChild>
              <Link href={CLOSING_CTA.cta.href}>
                {CLOSING_CTA.cta.label}
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 px-6 py-8 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-sm text-muted-foreground sm:flex-row">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo/varqzuno-logo-on-dark-600w.png"
              alt="Varqzuno"
              width={314}
              height={160}
              className="h-7 w-auto"
            />
          </Link>

          <nav className="flex items-center gap-6 text-xs">
            <Link
              href="#product"
              className="transition-colors hover:text-foreground">
              Product
            </Link>
            <Link
              href="#how-it-works"
              className="transition-colors hover:text-foreground">
              How it works
            </Link>
            <Link
              href="#pricing"
              className="transition-colors hover:text-foreground">
              Pricing
            </Link>
          </nav>

          <a
            href={FOOTER.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-4">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            <span>{FOOTER.author}</span>
          </a>
        </div>
      </footer>
    </main>
  );
}
