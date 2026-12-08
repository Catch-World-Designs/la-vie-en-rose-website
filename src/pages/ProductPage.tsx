import { useEffect, useState } from "react";
import { Check, ChevronDown, Flower2, Gift, Heart, MessageSquare, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { AccordionItem } from "@/components/Accordion";
import { CtaBand } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { Button, Container, Reveal, Stars } from "@/components/ui";
import { Link } from "@/lib/router";
import { useStore } from "@/lib/store";
import {
  BUSINESS,
  PRODUCTS,
  formatPrice,
  occasionBySlug,
  priceForSize,
  productBySlug,
  SIZES,
  type Size,
} from "@/data/catalog";
import { cn } from "@/utils/cn";
import { NotFound } from "./NotFound";

type Tab = "inside" | "care" | "delivery" | "none";

const toggle = (tab: Tab, target: Tab): Tab => (tab === target ? "none" : target);

export function ProductPage({ slug }: { slug: string }) {
  const product = productBySlug(slug);
  const { addItem, wishlist, toggleWishlist } = useStore();
  const [size, setSize] = useState<Size>("standard");
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<Tab>("inside");

  useEffect(() => {
    setSize("standard");
    setQty(1);
    setTab("inside");
  }, [slug]);

  if (!product) return <NotFound />;

  const wished = wishlist.includes(product.slug);
  const price = priceForSize(product.price, size);
  const primaryOccasion = occasionBySlug(product.occasions[0]);
  const related = PRODUCTS.filter(
    (item) => item.slug !== product.slug && item.occasions.some((occasion) => product.occasions.includes(occasion)),
  ).slice(0, 3);
  if (related.length < 3) {
    for (const item of PRODUCTS) {
      if (related.length >= 3) break;
      if (item.slug !== product.slug && !related.includes(item)) related.push(item);
    }
  }

  return (
    <>
      <Container className="py-8 lg:py-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-ink-500">
          <Link to="/" className="transition-colors hover:text-wine-700">Home</Link>
          <span aria-hidden="true" className="text-wine-300">/</span>
          <Link to="/shop" className="transition-colors hover:text-wine-700">Shop</Link>
          <span aria-hidden="true" className="text-wine-300">/</span>
          {primaryOccasion && (
            <>
              <Link to={`/shop?occasion=${primaryOccasion.slug}`} className="transition-colors hover:text-wine-700">
                {primaryOccasion.short}
              </Link>
              <span aria-hidden="true" className="text-wine-300">/</span>
            </>
          )}
          <span className="text-wine-700" aria-current="page">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-16">
          <Reveal>
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-blush-100 shadow-card">
              <img src={product.image} alt={product.alt} className="size-full object-cover" fetchPriority="high" />
              {product.badge && (
                <span className="absolute left-5 top-5 rounded-full bg-cream/95 px-4 py-1.5 text-[13px] font-semibold text-wine-700 shadow-sm">
                  {product.badge}
                </span>
              )}
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Flower2, title: "Made to order", text: "Hand-tied fresh on the day" },
                { icon: ShieldCheck, title: "Freshness promise", text: "Lovely for 5–7 days" },
                { icon: MessageSquare, title: "Free card", text: "Handwritten by us" },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-3 rounded-xl border border-blush-200 bg-white p-3">
                  <Icon className="size-5 shrink-0 text-wine-600" strokeWidth={1.6} />
                  <span className="min-w-0">
                    <span className="block text-[13px] font-medium leading-tight text-ink-900">{title}</span>
                    <span className="block text-[12px] leading-tight text-ink-500">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="animate-fade-up">
            {primaryOccasion && (
              <Link
                to={`/occasions/${primaryOccasion.slug}`}
                className="text-[12px] font-medium uppercase tracking-[0.24em] text-wine-600 transition-colors hover:text-wine-800"
              >
                {primaryOccasion.short}
              </Link>
            )}
            <h1 className="mt-2 font-display text-[36px] leading-[1.1] text-ink-900 md:text-[44px]">{product.name}</h1>
            <div className="mt-3 flex items-center gap-2 text-[13px] text-ink-500">
              <Stars value={product.rating} size={15} />
              <span className="tabular-nums">
                {product.rating.toFixed(1)} · {product.reviews} reviews
              </span>
            </div>
            <p className="mt-4 font-display text-[34px] leading-none tabular-nums text-wine-800">{formatPrice(price)}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-600">{product.description}</p>

            {/* Size */}
            <fieldset className="mt-8">
              <legend className="mb-3 text-[12px] font-medium uppercase tracking-[0.2em] text-ink-500">
                Choose a size
              </legend>
              <div className="grid grid-cols-3 gap-2.5">
                {SIZES.map((option) => {
                  const selected = size === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSize(option.id)}
                      aria-pressed={selected}
                      className={cn(
                        "cursor-pointer rounded-xl border p-3 text-left transition-all duration-200",
                        selected
                          ? "border-wine-600 bg-wine-50 shadow-[0_0_0_1px_var(--color-wine-600)]"
                          : "border-blush-300 bg-white hover:border-wine-400",
                      )}
                    >
                      <span className="flex items-center justify-between text-sm font-medium text-ink-900">
                        {option.label}
                        {selected && <Check className="size-4 text-wine-600" strokeWidth={2.5} />}
                      </span>
                      <span className="mt-1 block text-[13px] tabular-nums text-wine-700">
                        {formatPrice(priceForSize(product.price, option.id))}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-[13px] text-ink-500">{SIZES.find((option) => option.id === size)?.note}</p>
            </fieldset>

            {/* Quantity + actions */}
            <div className="mt-6 flex flex-wrap items-stretch gap-3">
              <div className="inline-flex h-14 items-center rounded-full border border-blush-300 bg-white">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  disabled={qty <= 1}
                  aria-label="Decrease quantity"
                  className="flex size-14 cursor-pointer items-center justify-center rounded-full text-ink-700 transition-colors hover:text-wine-700 disabled:cursor-default disabled:opacity-35"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-7 text-center text-[16px] font-medium tabular-nums" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.min(20, value + 1))}
                  aria-label="Increase quantity"
                  className="flex size-14 cursor-pointer items-center justify-center rounded-full text-ink-700 transition-colors hover:text-wine-700"
                >
                  <Plus className="size-4" />
                </button>
              </div>
              <Button size="lg" className="min-w-[200px] flex-1" onClick={() => addItem(product.slug, size, qty, true)}>
                Add to Cart · {formatPrice(price * qty)}
              </Button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.slug)}
                aria-pressed={wished}
                aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
                title={wished ? "Remove from wishlist" : "Save to wishlist"}
                className={cn(
                  "flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 active:scale-95",
                  wished
                    ? "border-wine-600 bg-wine-50 text-wine-600"
                    : "border-blush-300 bg-white text-ink-600 hover:border-wine-400 hover:text-wine-600",
                )}
              >
                <Heart className="size-5" fill={wished ? "currentColor" : "none"} strokeWidth={1.8} />
              </button>
            </div>

            <div className="mt-6 space-y-3 rounded-2xl bg-blush-100 p-5 text-[14px] text-ink-700">
              <p className="flex items-center gap-3">
                <Truck className="size-5 shrink-0 text-wine-600" strokeWidth={1.6} />
                <span>
                  Order by <strong className="font-semibold text-ink-900">{BUSINESS.cutoff}</strong> for same-day local
                  delivery. Free delivery over {formatPrice(BUSINESS.freeDeliveryOver)}.
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Gift className="size-5 shrink-0 text-wine-600" strokeWidth={1.6} />
                <span>Add chocolates, a teddy bear or a balloon at checkout, with a free handwritten card.</span>
              </p>
            </div>

            <div className="mt-6 border-t border-blush-200">
              <AccordionItem title="What’s inside" open={tab === "inside"} onToggle={() => setTab(toggle(tab, "inside"))}>
                <ul className="space-y-2">
                  {product.flowers.map((flower) => (
                    <li key={flower} className="flex items-center gap-2.5">
                      <Check className="size-4 shrink-0 text-wine-600" strokeWidth={2.5} /> {flower}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[13px] text-ink-500">
                  Exact blooms may vary with the season. We always match the colour, style and value shown.
                </p>
              </AccordionItem>
              <AccordionItem title="Care instructions" open={tab === "care"} onToggle={() => setTab(toggle(tab, "care"))}>
                Trim the stems at an angle, refresh the water every two days, and keep your flowers out of direct sun
                and away from fruit. With a little care, most arrangements stay lovely for five to seven days.
              </AccordionItem>
              <AccordionItem title="Delivery & pickup" open={tab === "delivery"} onToggle={() => setTab(toggle(tab, "delivery"))}>
                Same-day delivery is available on orders placed before {BUSINESS.cutoff}. Local delivery is{" "}
                {formatPrice(BUSINESS.deliveryFee)}, or free on orders over {formatPrice(BUSINESS.freeDeliveryOver)}.
                Prefer to collect? Choose pickup at checkout and your arrangement will be wrapped and ready during shop
                hours.
              </AccordionItem>
            </div>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section className="border-t border-blush-200 bg-blush-50 py-16 lg:py-20">
          <Container>
            <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-[28px] leading-tight text-ink-900 md:text-[36px]">You may also love</h2>
                <p className="mt-2 text-[15px] text-ink-600">More arrangements our customers adore.</p>
              </div>
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 border-b border-wine-300 pb-1 text-sm font-medium text-wine-700 transition-colors hover:border-wine-600"
              >
                View all
                <ChevronDown className="size-4 -rotate-90 transition-transform duration-200 group-hover:-translate-x-1" />
              </Link>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
              {related.map((item, index) => (
                <ProductCard key={item.slug} product={item} delay={index * 60} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}
