import { cn } from "@/utils/cn";
import { Link } from "@/lib/router";

/** Spiral-rose bloom, drawn once and reused at several scales. */
function Bloom({ stem = true }: { stem?: boolean }) {
  return (
    <>
      <path d="M24 5C15.7 5 9 11.3 9 19.2c0 3.6 1.6 6.9 4.2 9.3" />
      <path d="M24 5c8.3 0 15 6.3 15 14.2 0 3.6-1.6 6.9-4.2 9.3" />
      <path d="M13.2 28.5c2.9 2.5 6.7 4 10.8 4 4.1 0 7.9-1.5 10.8-4" />
      <path d="M9 19.2c-1.7-1.3-2.7-3.5-2.5-5.8 2 .2 3.8 1.4 4.8 3.1" />
      <path d="M39 19.2c1.7-1.3 2.7-3.5 2.5-5.8-2 .2-3.8 1.4-4.8 3.1" />
      <path d="M24 11.5c-5 0-8.6 3.5-8.6 8 0 4 3.1 7 7.1 7 3.3 0 5.8-2.4 5.8-5.5 0-2.6-1.9-4.5-4.4-4.5-2 0-3.5 1.4-3.5 3.2 0 1.4 1 2.4 2.3 2.4" />
      {stem && (
        <>
          <path d="M24 32.5V45" />
          <path d="M24 39.5c-4.2 0-7.6-2.6-8.8-6.6 4.2-.4 7.8 2.2 8.8 6.6Z" />
          <path d="M24 41c4 0 7.2-2.4 8.4-6.2-4-.4-7.4 2-8.4 6.2Z" />
        </>
      )}
    </>
  );
}

/** Small brand mark used beside the wordmark and in the header. */
export function RoseMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <Bloom />
    </svg>
  );
}

/** Large decorative line-art for section corners. Colour comes from `text-*`. */
export function RoseArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(10 4) scale(2.1)">
        <Bloom stem={false} />
      </g>
      <path d="M60 92c-8 62-22 124-44 200" />
      <path d="M49 152c-22-2-40-17-46-42 25-2 42 13 46 42Z" />
      <path d="M41 190c21-4 37-21 39-46-23 2-37 19-39 46Z" />
      <path d="M31 228c-18-1-33-14-39-36 21-1 35 12 39 36Z" />
      <g transform="translate(138 118) scale(1.3)">
        <Bloom stem={false} />
      </g>
      <path d="M169 186c8 38 6 74-6 110" />
      <path d="M174 222c14-2 26-13 29-30-15-1-27 10-29 30Z" />
      <path d="M167 262c-12-1-23-10-27-25 15-1 24 9 27 25Z" />
      <circle cx="118" cy="150" r="2.4" />
      <circle cx="131" cy="172" r="2.4" />
      <circle cx="108" cy="186" r="2.4" />
      <circle cx="140" cy="208" r="2.4" />
      <circle cx="122" cy="232" r="2.4" />
      <path d="M118 150c-8 20-12 40-14 62M131 172c-6 18-10 36-13 58" />
    </svg>
  );
}

export function Logo({ light = false, compact = false, className }: { light?: boolean; compact?: boolean; className?: string }) {
  return (
    <Link
      to="/"
      aria-label="La Vie en Rose Flowers LLC, home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <RoseMark
        className={cn(
          "shrink-0 transition-transform duration-500 ease-out group-hover:rotate-[-8deg]",
          compact ? "size-8" : "size-9 sm:size-12",
          light ? "text-blush-200" : "text-wine-600",
        )}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "whitespace-nowrap font-display text-[20px] leading-none tracking-tight sm:text-[27px]",
            light ? "text-cream" : "text-ink-900",
          )}
        >
          La Vie en Rose
        </span>
        <span
          className={cn(
            "mt-1.5 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.28em] sm:tracking-[0.44em]",
            light ? "text-blush-300" : "text-wine-600",
          )}
        >
          Flowers LLC
        </span>
      </span>
    </Link>
  );
}
