import { useEffect, useRef, useState, type FormEvent } from "react";
import { Flower2, Search, X } from "lucide-react";
import { IconButton } from "./ui";
import { Link, navigate } from "@/lib/router";
import { useEscape, useLockBody, useStore } from "@/lib/store";
import { OCCASIONS, PRODUCTS, formatPrice, occasionBySlug } from "@/data/catalog";

const SUGGESTIONS = ["Red roses", "Wedding", "Sunflowers", "Valentine", "Pink", "Gift"];

function matches(haystack: string, needle: string) {
  return haystack.toLowerCase().includes(needle.toLowerCase());
}

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [term, setTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const close = () => setSearchOpen(false);

  useLockBody(searchOpen);
  useEscape(searchOpen, close);

  useEffect(() => {
    if (!searchOpen) return;
    setTerm("");
    const id = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => window.clearTimeout(id);
  }, [searchOpen]);

  if (!searchOpen) return null;

  const query = term.trim();
  const occasionHits = query
    ? OCCASIONS.filter((occasion) => matches(`${occasion.title} ${occasion.tagline} ${occasion.blooms.join(" ")}`, query))
    : [];
  const productHits = query
    ? PRODUCTS.filter((product) =>
        matches(
          `${product.name} ${product.description} ${product.flowers.join(" ")} ${product.occasions.map((s) => occasionBySlug(s)?.short ?? "").join(" ")}`,
          query,
        ),
      ).slice(0, 6)
    : [];

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!query) return;
    navigate(`/shop?q=${encodeURIComponent(query)}`);
    close();
  };

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Search flowers">
      <div className="absolute inset-0 bg-ink-900/55 backdrop-blur-sm animate-fade-in" onClick={close} />
      <div className="relative mx-auto mt-16 w-[min(92vw,680px)] overflow-hidden rounded-3xl bg-white shadow-lift animate-slide-down sm:mt-24">
        <form id="site-search" onSubmit={submit} className="flex items-center gap-3 border-b border-blush-200 px-5">
          <Search className="size-5 shrink-0 text-wine-600" />
          <input
            ref={inputRef}
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Search bouquets, roses, occasions…"
            aria-label="Search flowers"
            className="h-16 min-w-0 flex-1 bg-transparent text-lg text-ink-900 outline-none placeholder:text-ink-400"
          />
          <IconButton label="Close search" onClick={close}>
            <X className="size-5" />
          </IconButton>
        </form>

        <div className="max-h-[62vh] overflow-y-auto p-3">
          {!query ? (
            <div className="p-3">
              <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.2em] text-ink-500">Popular searches</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setTerm(suggestion)}
                    className="rounded-full border border-blush-200 px-4 py-2 text-sm text-ink-700 transition-colors hover:border-wine-400 hover:text-wine-700"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <p className="mb-3 mt-7 text-[12px] font-medium uppercase tracking-[0.2em] text-ink-500">Shop by occasion</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {OCCASIONS.map((occasion) => (
                  <Link
                    key={occasion.slug}
                    to={`/occasions/${occasion.slug}`}
                    onClick={close}
                    className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-blush-50"
                  >
                    <img src={occasion.image} alt="" className="size-11 shrink-0 rounded-lg object-cover" />
                    <span className="text-sm leading-tight text-ink-800">{occasion.short}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : occasionHits.length === 0 && productHits.length === 0 ? (
            <p className="p-8 text-center text-ink-500">
              No arrangements match “{query}”. Try “roses”, “sunflowers” or “wedding”.
            </p>
          ) : (
            <ul className="space-y-1">
              {productHits.map((product) => (
                <li key={product.slug}>
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={close}
                    className="flex items-center gap-4 rounded-xl p-2 transition-colors hover:bg-blush-50"
                  >
                    <img src={product.image} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-base text-ink-900">{product.name}</span>
                      <span className="block truncate text-[13px] text-ink-500">
                        {product.occasions.map((slug) => occasionBySlug(slug)?.short).join(" · ")}
                      </span>
                    </span>
                    <span className="font-medium tabular-nums text-wine-700">{formatPrice(product.price)}</span>
                  </Link>
                </li>
              ))}
              {occasionHits.slice(0, 3).map((occasion) => (
                <li key={occasion.slug}>
                  <Link
                    to={`/occasions/${occasion.slug}`}
                    onClick={close}
                    className="flex items-center gap-4 rounded-xl p-2 transition-colors hover:bg-blush-50"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-wine-50 text-wine-600">
                      <Flower2 className="size-5" />
                    </span>
                    <span>
                      <span className="block font-display text-base text-ink-900">{occasion.short}</span>
                      <span className="text-[13px] text-ink-500">{occasion.tagline}</span>
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="submit"
                  form="site-search"
                  className="w-full rounded-xl p-3 text-left text-sm font-medium text-wine-700 transition-colors hover:bg-blush-50"
                >
                  See all results for “{query}” →
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
