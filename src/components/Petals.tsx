import { cn } from "@/utils/cn";

const PETALS = [
  { left: "6%", delay: 0, dur: 17, size: 13 },
  { left: "18%", delay: 4, dur: 21, size: 10 },
  { left: "31%", delay: 9, dur: 19, size: 14 },
  { left: "44%", delay: 2, dur: 23, size: 9 },
  { left: "58%", delay: 12, dur: 18, size: 12 },
  { left: "70%", delay: 6, dur: 22, size: 11 },
  { left: "83%", delay: 15, dur: 20, size: 13 },
  { left: "93%", delay: 8, dur: 24, size: 9 },
];

/** Slowly drifting rose petals for the hero. Purely decorative. */
export function Petals({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden text-wine-300", className)}>
      {PETALS.map((petal, index) => (
        <span
          key={index}
          className="petal-track"
          style={{
            left: petal.left,
            ["--dur" as string]: `${petal.dur}s`,
            ["--delay" as string]: `${petal.delay}s`,
          }}
        >
          <svg
            className="petal"
            style={{ width: petal.size, height: petal.size * 1.35, ["--delay" as string]: `${-petal.delay}s` }}
            viewBox="0 0 20 27"
          >
            <path d="M10 1C16.5 6.5 19 15 10 26 1 15 3.5 6.5 10 1Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}
