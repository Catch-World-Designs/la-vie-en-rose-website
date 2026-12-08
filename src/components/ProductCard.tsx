import { ArrowRight, Flower2, Heart } from "lucide-react";
import { Button, Reveal, Stars } from "./ui";
import { Link } from "@/lib/router";
import { useStore } from "@/lib/store";
import { formatPrice, type Product } from "@/data/catalog";
import { cn } from "@/utils/cn";

export function ProductCard({
  product,
  delay,
  compact = false,
  className,
}: {
  product: Product;
  delay?: number;
  /** Tighter card for six-across grids. */
  compact?: boolean;
  className?: string;
}) {
  const { addItem, wishlist, toggleWishlist } = useStore();
  const wished = wishlist.includes(product.slug);
  const to = `/product/${product.slug}`;

  return (
    <Reveal delay={delay} className={cn("group flex", className)}>
      <article className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-blush-200 bg-white shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift">
        <Link to={to} className="relative block aspect-square overflow-hidden bg-blush-100" aria-label={product.name}>
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1 text-[12px] font-semibold text-wine-700 shadow-sm">
              {product.badge}
            </span>
          )}
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          title={wished ? "Remove from wishlist" : "Save to wishlist"}
          className={cn(
            "absolute right-3 top-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-all duration-200 hover:scale-110 active:scale-95",
            wished ? "text-wine-600" : "text-ink-600 hover:text-wine-600",
          )}
        >
          <Heart className="size-[18px]" fill={wished ? "currentColor" : "none"} strokeWidth={1.8} />
        </button>

        {compact ? (
          <div className="flex flex-1 flex-col p-3 sm:p-3.5">
            <div className="flex items-center gap-1.5 text-[12px] text-ink-500">
              <Stars value={product.rating} size={12} />
              <span className="tabular-nums">{product.rating.toFixed(1)}</span>
            </div>
            <Link to={to} className="mt-1.5 font-display text-[17px] leading-tight text-ink-900 transition-colors hover:text-wine-700 sm:text-[18px]">
              {product.name}
            </Link>
            <span className="mt-auto pt-3 font-display text-[19px] tabular-nums text-wine-800">{formatPrice(product.price)}</span>
            <Button size="sm" full className="mt-2.5 px-3" onClick={() => addItem(product.slug)}>
              Add to Cart
            </Button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[12px] text-ink-500">
              <Stars value={product.rating} size={12} />
              <span className="tabular-nums">
                {product.rating.toFixed(1)} · {product.reviews} reviews
              </span>
            </div>
            <Link to={to} className="mt-2 font-display text-[20px] leading-tight text-ink-900 transition-colors hover:text-wine-700">
              {product.name}
            </Link>
            <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink-500">{product.description}</p>
            <div className="mt-auto flex items-center justify-between pt-4">
              <span className="font-display text-[21px] tabular-nums text-wine-800">{formatPrice(product.price)}</span>
              <span className="flex items-center gap-1 text-[12px] text-ink-500">
                <Flower2 className="size-3.5" /> Fresh today
              </span>
            </div>
            <Button size="sm" full className="mt-3" onClick={() => addItem(product.slug)}>
              Add to Cart
            </Button>
          </div>
        )}
      </article>
    </Reveal>
  );
}

/** Horizontal "mini" card used in occasion sections. */
export function ProductMini({ product }: { product: Product }) {
  const to = `/product/${product.slug}`;
  return (
    <Link
      to={to}
      className="group flex items-center gap-3 rounded-xl border border-blush-200 bg-white p-2 pr-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-wine-300 hover:shadow-card"
    >
      <img src={product.image} alt={product.alt} loading="lazy" className="size-16 shrink-0 rounded-lg object-cover" />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-display text-[16px] text-ink-900">{product.name}</span>
        <span className="block text-[13px] tabular-nums text-wine-700">{formatPrice(product.price)}</span>
      </span>
      <ArrowRight className="size-4 shrink-0 text-wine-400 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}
