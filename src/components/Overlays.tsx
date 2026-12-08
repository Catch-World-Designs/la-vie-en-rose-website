import { useEffect, useCallback, useState } from "react";
import { ArrowUp, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEscape, useLockBody } from "@/lib/store";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/* Lightbox                                                            */
/* ------------------------------------------------------------------ */

export interface LightboxItem {
  src: string;
  caption: string;
  category?: string;
}

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  useLockBody(true);
  useEscape(true, onClose);
  const total = items.length;

  const go = useCallback(
    (step: number) => {
      if (total === 0) return;
      onIndex((index + step + total) % total);
    },
    [index, total, onIndex],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const item = items[index];
  if (!item) return null;

  const control =
    "absolute flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-cream backdrop-blur transition-all duration-200 hover:bg-white hover:text-wine-800 active:scale-95";

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-ink-900/90 p-4 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
    >
      <button type="button" aria-label="Close" className={cn(control, "right-4 top-4")} onClick={onClose}>
        <X className="size-5" />
      </button>
      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            className={cn(control, "left-3 top-1/2 -translate-y-1/2 sm:left-6")}
            onClick={(event) => {
              event.stopPropagation();
              go(-1);
            }}
          >
            <ChevronLeft className="size-6" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            className={cn(control, "right-3 top-1/2 -translate-y-1/2 sm:right-6")}
            onClick={(event) => {
              event.stopPropagation();
              go(1);
            }}
          >
            <ChevronRight className="size-6" />
          </button>
        </>
      )}

      <figure className="max-h-full w-full max-w-5xl animate-pop" onClick={(event) => event.stopPropagation()}>
        <div key={index} className="flex justify-center animate-fade-in">
          <img
            src={item.src}
            alt={item.caption}
            className="max-h-[76vh] w-auto max-w-full rounded-2xl object-contain shadow-lift"
          />
        </div>
        <figcaption className="mt-4 flex items-center justify-between gap-4 text-cream">
          <span className="font-display text-lg">{item.caption}</span>
          <span className="shrink-0 text-sm text-ink-300">
            {item.category ? `${item.category} · ` : ""}
            {index + 1} / {total}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Back to top                                                         */
/* ------------------------------------------------------------------ */

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed bottom-6 right-5 z-30 flex size-11 cursor-pointer items-center justify-center rounded-full border border-blush-200 bg-white text-wine-700 shadow-lift transition-all duration-300 hover:-translate-y-1 hover:bg-wine-600 hover:text-white",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
