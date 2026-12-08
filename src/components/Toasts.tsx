import { Check } from "lucide-react";
import { useStore } from "@/lib/store";

export function Toasts() {
  const { toasts } = useStore();
  if (toasts.length === 0) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex flex-col items-center gap-2 px-4" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex max-w-full items-center gap-3 rounded-full bg-ink-900/95 py-2 pl-2 pr-5 text-sm text-cream shadow-lift backdrop-blur animate-slide-down"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-wine-600">
            <Check className="size-4" strokeWidth={2.5} />
          </span>
          <span className="truncate">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
