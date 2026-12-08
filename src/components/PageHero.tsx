import type { ReactNode } from "react";
import { BUSINESS } from "@/data/catalog";
import { cn } from "@/utils/cn";
import { RoseArt } from "./Logo";
import { Container, Reveal } from "./ui";

interface Crumb {
  label: string;
  to?: string;
}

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
  const centered = !image;
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush-100 via-blush-50 to-cream">
      <RoseArt className="pointer-events-none absolute -left-20 -top-6 h-[250px] w-auto text-wine-600 opacity-[0.12]" />
      <RoseArt className="pointer-events-none absolute -bottom-12 -right-16 h-[250px] w-auto -scale-x-100 text-wine-600 opacity-[0.12]" />
      <Container className="relative py-14 md:py-20">
        <div className={cn(image ? "grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]" : "mx-auto max-w-2xl text-center")}>
          <div className="animate-fade-up">
            {crumbs && crumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className={cn("mb-5 flex flex-wrap items-center gap-2 text-[13px] text-ink-500", centered && "justify-center")}>
                {crumbs.map((crumb, index) => (
                  <span key={crumb.label} className="flex items-center gap-2">
                    {index > 0 && (
                      <span aria-hidden="true" className="text-wine-300">
                        /
                      </span>
                    )}
                    {crumb.to ? (
                      <a href={`#${crumb.to}`} className="transition-colors hover:text-wine-700">
                        {crumb.label}
                      </a>
                    ) : (
                      <span className="text-wine-700" aria-current="page">
                        {crumb.label}
                      </span>
                    )}
                  </span>
                ))}
              </nav>
            )}
            {eyebrow && (
              <p className={cn("mb-3 flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.24em] text-wine-600", centered && "justify-center")}>
                {eyebrow}
              </p>
            )}
            <h1 className="font-display text-[38px] leading-[1.1] text-ink-900 md:text-[54px]">{title}</h1>
            {subtitle && <p className={cn("mt-4 text-[17px] leading-relaxed text-ink-600", centered && "mx-auto max-w-xl")}>{subtitle}</p>}
            {children && <div className={cn("mt-7", centered && "flex flex-wrap justify-center gap-3")}>{children}</div>}
          </div>
          {image && (
            <div className="relative animate-fade-up [animation-delay:120ms]">
              <div className="absolute -left-4 -top-4 h-40 w-40 rounded-[2rem] bg-wine-200/50" aria-hidden="true" />
              <img src={image} alt={imageAlt} className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-blush-100">
      <RoseArt className="pointer-events-none absolute -bottom-12 -left-20 h-[240px] w-auto text-wine-600 opacity-[0.16]" />
      <RoseArt className="pointer-events-none absolute -bottom-10 -right-16 h-[240px] w-auto -scale-x-100 text-wine-600 opacity-[0.16]" />
      <Container className="relative py-14 lg:py-16">
        <Reveal className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="font-display text-[30px] leading-tight text-wine-700 md:text-[38px]">Make Someone Smile Today</h2>
            <p className="mt-2 text-[16px] text-ink-600">Order fresh flowers for your special moments. Same-day delivery available.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#/shop"
              className="inline-flex h-14 items-center gap-2 rounded-full bg-wine-600 px-9 text-[15px] font-medium text-white shadow-button transition-all duration-200 hover:-translate-y-0.5 hover:bg-wine-700 active:scale-[0.97]"
            >
              Shop Now
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="tel:+15105270441"
              className="inline-flex h-14 items-center gap-2 rounded-full border border-wine-600/50 px-8 text-[15px] font-medium text-wine-700 transition-all duration-200 hover:bg-wine-600 hover:text-white"
            >
              Call {BUSINESS.phone}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
