import { ArrowRight, Flower2 as Rose, Minus, Plus, Trash2, Truck, X } from "lucide-react";
import { Button, IconButton } from "./ui";
import { Link } from "@/lib/router";
import { useEscape, useLockBody, useStore, type CartItem } from "@/lib/store";
import { BUSINESS, formatPrice, priceForSize, productBySlug, sizeLabel } from "@/data/catalog";
import { cn } from "@/utils/cn";

/** One line of the cart, shared by the drawer and the cart page. */
export function CartLine({ item, compact = false }: { item: CartItem; compact?: boolean }) {
  const { updateQty, removeItem } = useStore();
  const product = productBySlug(item.slug);
  if (!product) return null;
  const unit = priceForSize(product.price, item.size);

  return (
    <li className="flex gap-4 py-4">
      <Link to={`/product/${product.slug}`} className="shrink-0 overflow-hidden rounded-xl bg-blush-100">
        <img src={product.image} alt={product.alt} className={cn("object-cover", compact ? "size-20" : "size-24 sm:size-28")} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link to={`/product/${product.slug}`} className="font-display text-[17px] text-ink-900 hover:text-wine-700">
              {product.name}
            </Link>
            <p className="text-[13px] text-ink-500">
              {sizeLabel(item.size)} · {formatPrice(unit)} each
            </p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.slug, item.size)}
            aria-label={`Remove ${product.name}`}
            title="Remove"
            className="-mr-2 -mt-1 flex size-9 shrink-0 items-center justify-center rounded-full text-ink-400 transition-colors hover:bg-blush-100 hover:text-wine-700"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="inline-flex items-center rounded-full border border-blush-300 bg-white">
            <button
              type="button"
              onClick={() => updateQty(item.slug, item.size, item.qty - 1)}
              aria-label="Decrease quantity"
              className="flex size-9 items-center justify-center rounded-full text-ink-700 transition-colors hover:text-wine-700"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-medium tabular-nums">{item.qty}</span>
            <button
              type="button"
              onClick={() => updateQty(item.slug, item.size, item.qty + 1)}
              aria-label="Increase quantity"
              className="flex size-9 items-center justify-center rounded-full text-ink-700 transition-colors hover:text-wine-700"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
          <span className="font-display text-[18px] tabular-nums text-wine-800">{formatPrice(unit * item.qty)}</span>
        </div>
      </div>
    </li>
  );
}

export function FreeDeliveryMeter({ subtotal, className }: { subtotal: number; className?: string }) {
  const remaining = Math.max(0, BUSINESS.freeDeliveryOver - subtotal);
  const progress = Math.min(100, Math.round((subtotal / BUSINESS.freeDeliveryOver) * 100));
  return (
    <div className={cn("rounded-xl bg-blush-100 p-3 text-[13px] text-ink-700", className)}>
      <p className="flex items-center gap-2">
        <Truck className="size-4 text-wine-600" />
        {remaining > 0 ? (
          <span>
            You’re <strong className="font-semibold text-wine-700">{formatPrice(remaining)}</strong> away from free delivery
          </span>
        ) : (
          <span className="font-medium text-wine-700">You’ve unlocked free local delivery</span>
        )}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
        <div className="h-full rounded-full bg-wine-500 transition-[width] duration-500 ease-out" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

export function EmptyCart({ title = "Your cart is empty" }: { title?: string }) {
  return (
    <div className="flex flex-col items-center justify-center px-8 py-14 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-blush-100 text-wine-500">
        <Rose className="size-9" strokeWidth={1.2} />
      </span>
      <h3 className="mt-5 font-display text-[22px] text-ink-900">{title}</h3>
      <p className="mt-2 max-w-xs text-[15px] text-ink-500">
        Let’s find something beautiful. Fresh bouquets are waiting for you in the shop.
      </p>
      <Button to="/shop" className="mt-6">
        Shop Flowers <ArrowRight className="size-4" />
      </Button>
    </div>
  );
}

export function CartDrawer() {
  const { cartOpen, setCartOpen, items, subtotal, count } = useStore();
  const close = () => setCartOpen(false);
  useLockBody(cartOpen);
  useEscape(cartOpen, close);
  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-ink-900/55 backdrop-blur-sm animate-fade-in" onClick={close} />
      <aside className="absolute inset-y-0 right-0 flex w-[min(94vw,440px)] flex-col bg-cream shadow-lift animate-slide-right">
        <header className="flex items-center justify-between border-b border-blush-200 px-6 py-4">
          <h2 className="font-display text-[22px] text-ink-900">
            Your Cart <span className="ml-1 text-base text-ink-500 tabular-nums">({count})</span>
          </h2>
          <IconButton label="Close cart" onClick={close}>
            <X className="size-5" />
          </IconButton>
        </header>

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-2">
              <FreeDeliveryMeter subtotal={subtotal} className="my-3" />
              <ul className="divide-y divide-blush-200">
                {items.map((item) => (
                  <CartLine key={`${item.slug}-${item.size}`} item={item} compact />
                ))}
              </ul>
            </div>
            <footer className="space-y-3 border-t border-blush-200 bg-white px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="text-ink-600">Subtotal</span>
                <span className="font-display text-[22px] tabular-nums text-ink-900">{formatPrice(subtotal)}</span>
              </div>
              <p className="text-[13px] text-ink-500">Delivery, add-ons and taxes are calculated at checkout.</p>
              <Button to="/checkout" full onClick={close}>
                Checkout <ArrowRight className="size-4" />
              </Button>
              <Button to="/cart" variant="outline" full onClick={close}>
                View cart
              </Button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
