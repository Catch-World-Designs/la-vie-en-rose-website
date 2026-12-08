import type { ReactNode } from "react";
import { BUSINESS, IMAGES } from "@/data/catalog";
import { cn } from "@/utils/cn";
import { RoseMark } from "./Logo";
import { Container, Reveal } from "./ui";

interface Crumb {
  label: string;
  to?: string;
}

/** Photo banner with a deep wine wash and left-aligned white type. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs,
  image,
  imageAlt = "",
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  crumbs?: Crumb[];
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-wine-900 text-white">
      <img src={image ?? IMAGES.hero} alt={imageAlt} className="absolute inset-0 size-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-wine-900/85 via-wine-900/55 to-wine-900/15" />
      <Container className="relative py-14 md:py-[76px]">
        <div className="max-w-3xl animate-fade-up">
          {crumbs && crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-[12px] text-white/75">
              {crumbs.map((crumb, index) => (
                <span key={crumb.label} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {crumb.to ? (
                    <a href={`#${crumb.to}`} className="transition-colors hover:text-white">
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="text-white" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-white/90">{eyebrow}</p>}
          <h1 className="font-display text-[40px] font-medium leading-[1.05] md:text-[60px]">{title}</h1>
          {subtitle && <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/90">{subtitle}</p>}
          {children && <div className={cn("mt-7 flex flex-wrap gap-3")}>{children}</div>}
        </div>
      </Container>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-blush-100">
      <Container className="py-6">
        <Reveal className="flex items-center justify-between gap-4">
          <RoseMark className="hidden size-12 shrink-0 text-wine-600 sm:block" />
          <div className="flex flex-1 flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-display text-[28px] font-medium leading-tight text-wine-700 md:text-[30px]">Make Someone Smile Today</h2>
              <p className="text-[12px] text-ink-600">Order fresh flowers for their special moments.</p>
            </div>
            <a
              href="#/shop"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-wine-600 px-8 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-wine-700"
            >
              Shop Now
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
          <RoseMark className="hidden size-12 shrink-0 text-wine-600 sm:block" />
        </Reveal>
        <p className="sr-only">
          Call {BUSINESS.phone}
        </p>
      </Container>
    </section>
  );
}
