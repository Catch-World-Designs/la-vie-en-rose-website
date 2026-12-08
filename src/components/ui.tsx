import { useEffect, useRef, type MouseEventHandler, type ReactNode } from "react";
import { Heart, Star } from "lucide-react";
import { cn } from "@/utils/cn";
import { Link } from "@/lib/router";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/* Button                                                              */
/* ------------------------------------------------------------------ */

type Variant = "primary" | "outline" | "ghost" | "dark" | "light" | "onDark";
type BtnSize = "sm" | "md" | "lg";

const BUTTON_BASE =
  "inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-wide transition-all duration-200 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const BUTTON_VARIANTS: Record<Variant, string> = {
  primary: "bg-wine-600 text-white shadow-button hover:-translate-y-0.5 hover:bg-wine-700 active:translate-y-0 active:bg-wine-800",
  outline: "border border-wine-600/50 bg-transparent text-wine-700 hover:border-wine-600 hover:bg-wine-600 hover:text-white",
  ghost: "text-wine-700 hover:bg-wine-50",
  dark: "bg-ink-900 text-cream hover:bg-ink-800",
  light: "border border-blush-200 bg-white text-wine-700 hover:border-wine-300 hover:bg-blush-50",
  onDark: "bg-cream text-wine-800 hover:bg-white",
};

const BUTTON_SIZES: Record<BtnSize, string> = {
  sm: "h-10 px-5 text-[13px]",
  md: "h-12 px-7 text-sm",
  lg: "h-14 px-9 text-[15px]",
};

interface ButtonProps {
  to?: string;
  href?: string;
  variant?: Variant;
  size?: BtnSize;
  full?: boolean;
  className?: string;
  children?: ReactNode;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: "button" | "submit";
  disabled?: boolean;
  target?: string;
  rel?: string;
  "aria-label"?: string;
}

export function Button({
  to,
  href,
  variant = "primary",
  size = "md",
  full,
  className,
  children,
  onClick,
  type = "button",
  disabled,
  target,
  rel,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(BUTTON_BASE, BUTTON_VARIANTS[variant], BUTTON_SIZES[size], full && "w-full", className);
  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} target={target} rel={rel} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

/** Circular icon-only button. */
export function IconButton({
  label,
  onClick,
  children,
  className,
  disabled,
}: {
  label: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-700 transition-all duration-200 hover:bg-wine-50 hover:text-wine-700 active:scale-95 disabled:cursor-default disabled:opacity-40",
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Typography helpers                                                  */
/* ------------------------------------------------------------------ */

export function Eyebrow({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <p
      className={cn(
        "mb-3 flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.24em]",
        light ? "text-blush-200" : "text-wine-600",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Thin rule with a small heart, used under section titles. */
export function Ornament({ className, light }: { className?: string; light?: boolean }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className={cn("h-px w-12", light ? "bg-blush-200/50" : "bg-wine-300")} />
      <Heart className={cn("size-3.5", light ? "text-blush-200" : "text-wine-500")} fill="currentColor" strokeWidth={1.5} />
      <span className={cn("h-px w-12", light ? "bg-blush-200/50" : "bg-wine-300")} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll reveal                                                       */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-in");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -32px 0px" },
    );
    observer.observe(el);
    // Safety net: never leave content hidden if the observer misfires.
    const fallback = window.setTimeout(() => el.classList.add("is-in"), 2600);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div ref={ref} className={cn("reveal", className)} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Rating + price                                                      */
/* ------------------------------------------------------------------ */

export function Stars({ value, className, size = 14 }: { value: number; className?: string; size?: number }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5 text-gold", className)} role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((step) => (
        <Star
          key={step}
          width={size}
          height={size}
          fill={step <= Math.round(value) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={1.5}
          className={step <= Math.round(value) ? "" : "opacity-40"}
        />
      ))}
    </span>
  );
}

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-2 text-[13px] text-ink-500">
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-2">
          {index > 0 && <span aria-hidden="true" className="text-wine-300">/</span>}
          {item.to ? (
            <Link to={item.to} className="transition-colors hover:text-wine-700">
              {item.label}
            </Link>
          ) : (
            <span className="text-wine-700" aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
