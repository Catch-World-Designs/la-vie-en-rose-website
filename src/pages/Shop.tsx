import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Check, Heart, SearchX, SlidersHorizontal, X } from "lucide-react";
import { CtaBand, PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { Button, Container, Reveal } from "@/components/ui";
import { Link, navigate, type Route } from "@/lib/router";
import { useStore } from "@/lib/store";
import {
  COLORS,
  IMAGES,
  OCCASIONS,
  PRODUCTS,
  isOccasionSlug,
  occasionBySlug,
  type ColorId,
  type OccasionSlug,
  type Product,
} from "@/data/catalog";
import { cn } from "@/utils/cn";

type Band = "all" | "under60" | "60to80" | "over80";
type SortId = "featured" | "price-asc" | "price-desc" | "rating";

const BANDS: { id: Band; label: string; test: (price: number) => boolean }[] = [
  { id: "all", label: "Any price", test: () => true },
  { id: "under60", label: "Under $60", test: (price) => price < 60 },
  { id: "60to80", label: "$60 – $80", test: (price) => price >= 60 && price <= 80 },
  { id: "over80", label: "Over $80", test: (price) => price > 80 },
];

const SORTS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "rating", label: "Top rated" },
];

function matchesQuery(product: Product, query: string) {
  const haystack = [
    product.name,
    product.description,
    ...product.flowers,
    ...product.occasions.map((slug) => occasionBySlug(slug)?.short ?? ""),
    ...product.colors.map((id) => COLORS.find((color) => color.id === id)?.label ?? ""),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-b border-blush-200 py-5 first:pt-0 last:border-0 last:pb-0">
      <h3 className="mb-3 text-[12px] font-medium uppercase tracking-[0.2em] text-ink-500">{title}</h3>
      {children}
    </div>
  );
}

function OptionRow({
  label,
  count,
  selected,
  onClick,
}: {
  label: string;
  count?: number;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[15px] transition-colors duration-150",
        selected ? "bg-wine-50 font-medium text-wine-700" : "text-ink-700 hover:bg-blush-50",
      )}
    >
      <span className="flex items-center gap-2.5">
        <span
          className={cn(
            "flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors",
            selected ? "border-wine-600 bg-wine-600 text-white" : "border-blush-300 bg-white",
          )}
        >
          {selected && <Check className="size-3" strokeWidth={3} />}
        </span>
        {label}
      </span>
      {count !== undefined && <span className="text-[13px] tabular-nums text-ink-400">{count}</span>}
    </button>
  );
}

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-wine-600 py-1.5 pl-3.5 pr-2 text-[13px] font-medium text-white">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove filter ${label}`}
        className="flex size-5 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/25"
      >
        <X className="size-3" strokeWidth={2.5} />
      </button>
    </span>
  );
}

export function ShopPage({ route }: { route: Route }) {
  const { wishlist } = useStore();
  const queryKey = route.query.toString();
  const params = new URLSearchParams(queryKey);
  const q = (params.get("q") ?? "").trim();
  const wishlistView = params.get("view") === "wishlist";

  const [occasion, setOccasion] = useState<OccasionSlug | "all">(() => {
    const initial = params.get("occasion");
    return isOccasionSlug(initial) ? initial : "all";
  });
  const [colors, setColors] = useState<ColorId[]>([]);
  const [band, setBand] = useState<Band>("all");
  const [sort, setSort] = useState<SortId>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Keep the occasion filter in sync when the page is reached through a link.
  useEffect(() => {
    const next = new URLSearchParams(queryKey).get("occasion");
    setOccasion(isOccasionSlug(next) ? next : "all");
    setFiltersOpen(false);
  }, [queryKey]);

  const activeCount = (occasion !== "all" ? 1 : 0) + colors.length + (band !== "all" ? 1 : 0);

  const results = useMemo(() => {
    const bandTest = BANDS.find((option) => option.id === band)?.test ?? (() => true);
    const list = wishlistView
      ? PRODUCTS.filter((product) => wishlist.includes(product.slug))
      : PRODUCTS.filter(
          (product) =>
            (occasion === "all" || product.occasions.includes(occasion)) &&
            (colors.length === 0 || colors.some((color) => product.colors.includes(color))) &&
            bandTest(product.price) &&
            (!q || matchesQuery(product, q)),
        );
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") return [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    return list;
  }, [wishlistView, wishlist, occasion, colors, band, q, sort]);

  const clearAll = () => {
    setOccasion("all");
    setColors([]);
    setBand("all");
    if (q) navigate(wishlistView ? "/shop?view=wishlist" : "/shop");
  };

  const toggleColor = (id: ColorId) =>
    setColors((prev) => (prev.includes(id) ? prev.filter((color) => color !== id) : [...prev, id]));

  const heading = wishlistView ? "Your Wishlist" : "Fresh Flowers, Handcrafted with Love";
  const subtitle = wishlistView
    ? "The bouquets you’ve saved for later. Add them to your cart when you’re ready."
    : "Romantic bouquets, wedding florals, birthday blooms and gifts. Every arrangement is made fresh to order.";

  return (
    <>
      <PageHero
        eyebrow={wishlistView ? "Saved bouquets" : "Our Shop"}
        title={heading}
        subtitle={subtitle}
        crumbs={[{ label: "Home", to: "/" }, { label: wishlistView ? "Wishlist" : "Shop" }]}
        image={wishlistView ? undefined : IMAGES.shop}
        imageAlt="Inside the La Vie en Rose flower shop, shelves lined with fresh flowers"
      />

      <Container className="py-12 lg:py-16">
        <div className={cn("lg:gap-12", !wishlistView && "lg:grid lg:grid-cols-[250px_1fr]")}>
          {!wishlistView && (
            <aside className={cn("mb-8 lg:mb-0 lg:block", filtersOpen ? "block" : "hidden")} aria-label="Filters">
              <div className="rounded-2xl border border-blush-200 bg-white p-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-display text-[20px] text-ink-900">Filters</h2>
                  {activeCount > 0 && (
                    <button
                      type="button"
                      onClick={clearAll}
                      className="cursor-pointer text-[13px] font-medium text-wine-700 underline-offset-4 hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <FilterGroup title="Occasion">
                  <div className="-mx-3 space-y-0.5">
                    <OptionRow
                      label="All occasions"
                      count={PRODUCTS.length}
                      selected={occasion === "all"}
                      onClick={() => setOccasion("all")}
                    />
                    {OCCASIONS.map((option) => (
                      <OptionRow
                        key={option.slug}
                        label={option.short}
                        count={PRODUCTS.filter((product) => product.occasions.includes(option.slug)).length}
                        selected={occasion === option.slug}
                        onClick={() => setOccasion(option.slug)}
                      />
                    ))}
                  </div>
                </FilterGroup>

                <FilterGroup title="Colour">
                  <div className="flex flex-wrap gap-3 px-1">
                    {COLORS.map((color) => {
                      const selected = colors.includes(color.id);
                      return (
                        <button
                          key={color.id}
                          type="button"
                          onClick={() => toggleColor(color.id)}
                          aria-pressed={selected}
                          aria-label={color.label}
                          title={color.label}
                          className="group flex cursor-pointer flex-col items-center gap-1.5"
                        >
                          <span
                            className={cn(
                              "flex size-8 items-center justify-center rounded-full border border-black/10 transition-all duration-200 group-hover:scale-110",
                              selected && "ring-2 ring-wine-500 ring-offset-2 ring-offset-white",
                            )}
                            style={{ backgroundColor: color.hex }}
                          >
                            {selected && (
                              <Check className={cn("size-4", color.id === "white" ? "text-wine-600" : "text-white")} strokeWidth={3} />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </FilterGroup>

                <FilterGroup title="Price">
                  <div className="-mx-3 space-y-0.5">
                    {BANDS.map((option) => (
                      <OptionRow
                        key={option.id}
                        label={option.label}
                        selected={band === option.id}
                        onClick={() => setBand(option.id)}
                      />
                    ))}
                  </div>
                </FilterGroup>
              </div>
            </aside>
          )}

          <div className="min-w-0">
            {/* Toolbar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-blush-200 pb-5">
              <div className="flex items-center gap-3">
                {!wishlistView && (
                  <button
                    type="button"
                    onClick={() => setFiltersOpen((open) => !open)}
                    aria-expanded={filtersOpen}
                    className={cn(
                      "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-200 lg:hidden",
                      filtersOpen || activeCount > 0
                        ? "border-wine-600 bg-wine-600 text-white"
                        : "border-blush-300 bg-white text-ink-800 hover:border-wine-400",
                    )}
                  >
                    <SlidersHorizontal className="size-4" /> Filters
                    {activeCount > 0 && (
                      <span className="flex size-5 items-center justify-center rounded-full bg-white/25 text-[12px]">{activeCount}</span>
                    )}
                  </button>
                )}
                <p className="text-[15px] text-ink-600" aria-live="polite">
                  <span className="font-semibold tabular-nums text-ink-900">{results.length}</span>{" "}
                  {results.length === 1 ? "arrangement" : "arrangements"}
                  {occasion !== "all" && !wishlistView && <> for {occasionBySlug(occasion)?.short.toLowerCase()}</>}
                </p>
              </div>
              {!wishlistView && (
                <label className="flex items-center gap-3 text-sm text-ink-600">
                  <span className="hidden sm:inline">Sort by</span>
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value as SortId)}
                    aria-label="Sort arrangements"
                    className="field h-11 w-auto rounded-full py-0 pl-4 pr-10 text-sm font-medium text-ink-800"
                  >
                    {SORTS.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            {/* Active filters */}
            {(activeCount > 0 || q) && !wishlistView && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {q && <Chip label={`Search: “${q}”`} onRemove={() => navigate("/shop")} />}
                {occasion !== "all" && <Chip label={occasionBySlug(occasion)?.short ?? ""} onRemove={() => setOccasion("all")} />}
                {colors.map((color) => (
                  <Chip
                    key={color}
                    label={COLORS.find((option) => option.id === color)?.label ?? ""}
                    onRemove={() => toggleColor(color)}
                  />
                ))}
                {band !== "all" && (
                  <Chip label={BANDS.find((option) => option.id === band)?.label ?? ""} onRemove={() => setBand("all")} />
                )}
              </div>
            )}

            {results.length === 0 ? (
              wishlistView ? (
                <div className="flex flex-col items-center rounded-2xl border border-blush-200 bg-white px-6 py-16 text-center">
                  <span className="flex size-20 items-center justify-center rounded-full bg-blush-100 text-wine-500">
                    <Heart className="size-9" strokeWidth={1.4} />
                  </span>
                  <h3 className="mt-5 font-display text-[24px] text-ink-900">Nothing saved yet</h3>
                  <p className="mt-2 max-w-sm text-[15px] text-ink-500">
                    Tap the heart on any bouquet to keep it here for later.
                  </p>
                  <Button to="/shop" className="mt-6">
                    Browse Flowers
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center rounded-2xl border border-blush-200 bg-white px-6 py-16 text-center">
                  <span className="flex size-20 items-center justify-center rounded-full bg-blush-100 text-wine-500">
                    <SearchX className="size-9" strokeWidth={1.4} />
                  </span>
                  <h3 className="mt-5 font-display text-[24px] text-ink-900">No arrangements match these filters</h3>
                  <p className="mt-2 max-w-sm text-[15px] text-ink-500">
                    Try removing a filter, or ask us to design something custom just for you.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Button onClick={clearAll}>Clear filters</Button>
                    <Button to="/contact" variant="outline">
                      Request a custom design
                    </Button>
                  </div>
                </div>
              )
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
                {results.map((product, index) => (
                  <ProductCard key={product.slug} product={product} delay={Math.min(index, 8) * 50} />
                ))}
              </div>
            )}

            {!wishlistView && (
              <p className="mt-10 text-center text-[14px] text-ink-500">
                Don’t see exactly what you pictured?{" "}
                <Link to="/contact" className="font-medium text-wine-700 underline-offset-4 hover:underline">
                  Ask us for a custom arrangement
                </Link>{" "}
                or call{" "}
                <a href="tel:+15105270441" className="font-medium text-wine-700 underline-offset-4 hover:underline">
                  +1 (510) 527-0441
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </Container>

      {!wishlistView && (
        <section className="border-t border-blush-200 bg-blush-50 py-16">
          <Container>
            <Reveal className="mb-8 text-center">
              <h2 className="font-display text-[28px] text-ink-900 md:text-[34px]">Shopping for a special occasion?</h2>
              <p className="mt-2 text-[15px] text-ink-600">Explore collections curated for the moments that matter.</p>
            </Reveal>
            <div className="no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-6">
              {OCCASIONS.map((occasion, index) => (
                <Reveal key={occasion.slug} delay={index * 50} className="w-40 shrink-0 sm:w-auto">
                  <Link
                    to={`/occasions/${occasion.slug}`}
                    className="group relative block aspect-square overflow-hidden rounded-2xl bg-wine-900 shadow-card"
                  >
                    <img
                      src={occasion.image}
                      alt={occasion.alt}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-wine-900/90 via-wine-900/45 via-45% to-transparent to-85%" />
                    <span className="absolute inset-x-0 bottom-0 p-3 font-display text-[16px] leading-tight text-cream">
                      {occasion.short}
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}
