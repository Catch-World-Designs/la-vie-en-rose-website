import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Lock,
  Package,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { CartLine, EmptyCart, FreeDeliveryMeter } from "@/components/CartDrawer";
import { Button, Container } from "@/components/ui";
import { Link } from "@/lib/router";
import { useStore } from "@/lib/store";
import {
  ADDONS,
  BUSINESS,
  formatPrice,
  priceForSize,
  productBySlug,
  sizeLabel,
  type Size,
} from "@/data/catalog";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function Field({
  label,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[13px] font-medium text-ink-700">
        {label}
        {error && <span className="ml-1.5 font-normal text-[#c0392b]">{error}</span>}
      </span>
      {children}
      {hint && !error && <span className="mt-1.5 block text-[12px] text-ink-500">{hint}</span>}
    </label>
  );
}

function SummaryRows({ subtotal, addons, delivery, total }: { subtotal: number; addons: number; delivery: number | null; total: number }) {
  return (
    <dl className="space-y-2.5 text-[15px]">
      <div className="flex justify-between">
        <dt className="text-ink-600">Subtotal</dt>
        <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
      </div>
      {addons > 0 && (
        <div className="flex justify-between">
          <dt className="text-ink-600">Add-ons</dt>
          <dd className="tabular-nums">{formatPrice(addons)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt className="text-ink-600">Delivery</dt>
        <dd className="tabular-nums">{delivery === null ? "Calculated at checkout" : delivery === 0 ? "Free" : formatPrice(delivery)}</dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-blush-200 pt-3">
        <dt className="font-display text-[18px] text-ink-900">Total</dt>
        <dd className="font-display text-[24px] tabular-nums text-wine-800">{formatPrice(total)}</dd>
      </div>
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* Cart page                                                           */
/* ------------------------------------------------------------------ */

export function CartPage() {
  const { items, subtotal, count, clearCart } = useStore();

  return (
    <Container className="py-10 lg:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-ink-500">
        <Link to="/" className="hover:text-wine-700">Home</Link>
        <span aria-hidden="true" className="text-wine-300">/</span>
        <span className="text-wine-700" aria-current="page">Cart</span>
      </nav>
      <h1 className="mt-4 font-display text-[34px] text-ink-900 md:text-[42px]">
        Your Cart <span className="text-[22px] text-ink-500 tabular-nums">({count})</span>
      </h1>

      {items.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-blush-200 bg-white">
          <EmptyCart />
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <div>
            <FreeDeliveryMeter subtotal={subtotal} className="mb-2" />
            <ul className="divide-y divide-blush-200 border-y border-blush-200">
              {items.map((item) => (
                <CartLine key={`${item.slug}-${item.size}`} item={item} />
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <Link to="/shop" className="group inline-flex items-center gap-2 text-sm font-medium text-wine-700 hover:underline underline-offset-4">
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> Continue shopping
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="cursor-pointer text-sm text-ink-500 transition-colors hover:text-wine-700"
              >
                Clear cart
              </button>
            </div>
          </div>

          <aside className="self-start rounded-3xl border border-blush-200 bg-white p-6 shadow-card lg:sticky lg:top-24 lg:p-8">
            <h2 className="font-display text-[24px] text-ink-900">Order Summary</h2>
            <div className="mt-5">
              <SummaryRows subtotal={subtotal} addons={0} delivery={null} total={subtotal} />
            </div>
            <Button to="/checkout" size="lg" full className="mt-6">
              Proceed to Checkout <ArrowRight className="size-4" />
            </Button>
            <ul className="mt-5 space-y-2 text-[13px] text-ink-600">
              <li className="flex items-center gap-2">
                <Truck className="size-4 text-wine-600" /> Free local delivery on orders over {formatPrice(BUSINESS.freeDeliveryOver)}
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-wine-600" /> Freshness guaranteed, or we make it right
              </li>
              <li className="flex items-center gap-2">
                <Lock className="size-4 text-wine-600" /> No online payment — we confirm with you first
              </li>
            </ul>
          </aside>
        </div>
      )}
    </Container>
  );
}

/* ------------------------------------------------------------------ */
/* Checkout page                                                       */
/* ------------------------------------------------------------------ */

interface Details {
  name: string;
  phone: string;
  email: string;
  method: "delivery" | "pickup";
  address: string;
  city: string;
  date: string;
  window: string;
  recipientName: string;
  recipientPhone: string;
  cardMessage: string;
}

type DetailsErrors = Partial<Record<keyof Details, string>>;

interface PlacedOrder {
  id: string;
  details: Details;
  lines: { name: string; size: Size; qty: number; total: number }[];
  addonNames: string[];
  addonsTotal: number;
  delivery: number;
  total: number;
}

const INITIAL: Details = {
  name: "",
  phone: "",
  email: "",
  method: "delivery",
  address: "",
  city: "",
  date: "",
  window: "",
  recipientName: "",
  recipientPhone: "",
  cardMessage: "",
};

const WINDOWS = ["9:00 AM – 12:00 PM", "12:00 PM – 3:00 PM", "3:00 PM – 6:00 PM"];

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function Steps({ current }: { current: 1 | 2 | 3 }) {
  const steps = ["Cart", "Details", "Confirmation"];
  return (
    <ol className="flex items-center gap-3 text-[13px]">
      {steps.map((step, index) => {
        const n = index + 1;
        const done = n < current;
        const active = n === current;
        return (
          <li key={step} className="flex items-center gap-3">
            <span
              className={cn(
                "flex size-7 items-center justify-center rounded-full border text-[12px] font-semibold transition-colors",
                done && "border-wine-600 bg-wine-600 text-white",
                active && "border-wine-600 bg-white text-wine-700",
                !done && !active && "border-blush-300 bg-white text-ink-400",
              )}
            >
              {done ? <Check className="size-3.5" strokeWidth={3} /> : n}
            </span>
            <span className={cn(active ? "font-medium text-ink-900" : "text-ink-500", "hidden sm:inline")}>{step}</span>
            {index < steps.length - 1 && <span className={cn("h-px w-8 sm:w-12", n < current ? "bg-wine-600" : "bg-blush-300")} />}
          </li>
        );
      })}
    </ol>
  );
}

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useStore();
  const [details, setDetails] = useState<Details>(INITIAL);
  const [addons, setAddons] = useState<string[]>([]);
  const [errors, setErrors] = useState<DetailsErrors>({});
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);

  const addonTotal = useMemo(
    () => addons.reduce((sum, id) => sum + (ADDONS.find((addon) => addon.id === id)?.price ?? 0), 0),
    [addons],
  );
  const delivery = details.method === "pickup" || subtotal >= BUSINESS.freeDeliveryOver ? 0 : BUSINESS.deliveryFee;
  const total = subtotal + addonTotal + delivery;

  const update = (key: keyof Details, value: string) => {
    setDetails((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const toggleAddon = (id: string) =>
    setAddons((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

  const validate = () => {
    const next: DetailsErrors = {};
    if (details.name.trim().length < 2) next.name = "Please enter your full name.";
    if (details.phone.replace(/\D/g, "").length < 7) next.phone = "Please enter a phone number we can reach you on.";
    if (!/^\S+@\S+\.\S+$/.test(details.email.trim())) next.email = "Please enter a valid email address.";
    if (details.method === "delivery") {
      if (details.address.trim().length < 5) next.address = "Please enter the street address.";
      if (!details.city) next.city = "Please choose a city.";
    }
    if (!details.date) next.date = "Please choose a date.";
    else if (details.date < todayISO()) next.date = "Please choose today or a later date.";
    if (!details.window) next.window = "Please choose a time window.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) {
      document.getElementById("checkout-form")?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    const lines = items.map((item) => {
      const product = productBySlug(item.slug);
      return {
        name: product?.name ?? item.slug,
        size: item.size,
        qty: item.qty,
        total: product ? priceForSize(product.price, item.size) * item.qty : 0,
      };
    });
    const orderId = `LVR-${Math.floor(100000 + Math.random() * 900000)}`;
    // Static site, no order backend: hand the order to the customer's email app.
    const body = [
      `Order request ${orderId}`,
      "",
      ...Object.entries(details)
        .filter(([, value]) => String(value).trim())
        .map(([key, value]) => `${key}: ${value}`),
      "",
      ...lines.map((line) => `${line.qty} x ${line.name} (${line.size}) - $${line.total}`),
      ...addons.map((id) => `Add-on: ${ADDONS.find((addon) => addon.id === id)?.name ?? id}`),
      "",
      `Estimated total: $${total}`,
    ].join("\n");
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(`Order request ${orderId}`)}&body=${encodeURIComponent(body)}`;
    setPlaced({
      id: orderId,
      details,
      lines,
      addonNames: addons.map((id) => ADDONS.find((addon) => addon.id === id)?.name ?? id),
      addonsTotal: addonTotal,
      delivery,
      total,
    });
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ----------------------------- Confirmation ----------------------------- */
  if (placed) {
    const d = placed.details;
    return (
      <Container className="py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <Steps current={3} />
          <div className="mt-8 rounded-3xl border border-blush-200 bg-white p-6 shadow-card sm:p-10 animate-fade-up">
            <div className="text-center">
              <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-wine-600 text-white">
                <Check className="size-10" strokeWidth={2} />
              </span>
              <h1 className="mt-6 font-display text-[32px] leading-tight text-ink-900 md:text-[40px]">
                Thank you, {d.name.split(" ")[0]}!
              </h1>
              <p className="mt-3 text-[16px] text-ink-600">
                Your order <strong className="font-semibold text-wine-700">{placed.id}</strong> is ready. Your email app should
                open with the order pre-filled — please press <strong>Send</strong> to submit it. If it didn’t open, email{" "}
                {BUSINESS.email} or call {BUSINESS.phone} and we’ll confirm everything with you.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-blush-50 p-5">
                <h2 className="flex items-center gap-2 font-display text-[18px] text-ink-900">
                  {d.method === "delivery" ? <Truck className="size-4 text-wine-600" /> : <Package className="size-4 text-wine-600" />}
                  {d.method === "delivery" ? "Delivery details" : "Pickup details"}
                </h2>
                <dl className="mt-3 space-y-1.5 text-[14px] text-ink-700">
                  {d.method === "delivery" && (
                    <>
                      <div className="flex gap-2"><dt className="w-20 shrink-0 text-ink-500">Address</dt><dd>{d.address}, {d.city}</dd></div>
                      {d.recipientName && <div className="flex gap-2"><dt className="w-20 shrink-0 text-ink-500">Recipient</dt><dd>{d.recipientName}{d.recipientPhone ? ` · ${d.recipientPhone}` : ""}</dd></div>}
                    </>
                  )}
                  <div className="flex gap-2"><dt className="w-20 shrink-0 text-ink-500">Date</dt><dd>{new Date(`${d.date}T12:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</dd></div>
                  <div className="flex gap-2"><dt className="w-20 shrink-0 text-ink-500">Window</dt><dd>{d.window}</dd></div>
                  {d.cardMessage && <div className="flex gap-2"><dt className="w-20 shrink-0 text-ink-500">Card</dt><dd className="italic">“{d.cardMessage}”</dd></div>}
                </dl>
              </div>
              <div className="rounded-2xl bg-blush-50 p-5">
                <h2 className="flex items-center gap-2 font-display text-[18px] text-ink-900">
                  <ShoppingBag className="size-4 text-wine-600" /> Order summary
                </h2>
                <ul className="mt-3 space-y-1.5 text-[14px] text-ink-700">
                  {placed.lines.map((line) => (
                    <li key={`${line.name}-${line.size}`} className="flex justify-between gap-3">
                      <span>
                        {line.qty} × {line.name} <span className="text-ink-500">({sizeLabel(line.size)})</span>
                      </span>
                      <span className="tabular-nums">{formatPrice(line.total)}</span>
                    </li>
                  ))}
                  {placed.addonNames.map((name) => (
                    <li key={name} className="flex justify-between gap-3">
                      <span>{name}</span>
                      <span className="text-ink-500">added</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-blush-300 pt-3">
                  <SummaryRows subtotal={placed.total - placed.addonsTotal - placed.delivery} addons={placed.addonsTotal} delivery={placed.delivery} total={placed.total} />
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-blush-200 p-5 text-[14px] text-ink-600">
              <p className="flex items-start gap-3">
                <CreditCard className="mt-0.5 size-5 shrink-0 text-wine-600" />
                <span>
                  <strong className="font-medium text-ink-900">Payment:</strong> nothing is charged online. Pay on
                  delivery or pickup, or by card over the phone when we confirm your order.
                </span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/shop" size="lg">
                Continue shopping <ArrowRight className="size-4" />
              </Button>
              <Button href={BUSINESS.phoneHref} variant="outline" size="lg">
                <Phone className="size-4" /> {BUSINESS.phone}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    );
  }

  /* ------------------------------- Empty cart ----------------------------- */
  if (items.length === 0) {
    return (
      <Container className="py-10 lg:py-14">
        <Steps current={2} />
        <div className="mt-8 rounded-3xl border border-blush-200 bg-white">
          <EmptyCart title="Nothing to check out yet" />
        </div>
      </Container>
    );
  }

  /* -------------------------------- Form ---------------------------------- */
  return (
    <Container className="py-10 lg:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Steps current={2} />
        <Link to="/cart" className="group inline-flex items-center gap-2 text-sm font-medium text-wine-700 hover:underline underline-offset-4">
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> Back to cart
        </Link>
      </div>
      <h1 className="mt-5 font-display text-[32px] text-ink-900 md:text-[40px]">Checkout</h1>
      <p className="mt-2 text-[15px] text-ink-500">Tell us where to send your flowers and when. We’ll confirm by phone or email.</p>

      <form id="checkout-form" onSubmit={submit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:gap-12">
        <div className="space-y-8">
          {/* Contact */}
          <section className="rounded-3xl border border-blush-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-[22px] text-ink-900">Contact</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}>
                <input className="field" value={details.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input type="tel" className="field" value={details.phone} onChange={(e) => update("phone", e.target.value)} placeholder="(510) 555-0123" autoComplete="tel" aria-invalid={!!errors.phone} />
              </Field>
              <Field label="Email" error={errors.email} className="sm:col-span-2">
                <input type="email" className="field" value={details.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} />
              </Field>
            </div>
          </section>

          {/* Method */}
          <section className="rounded-3xl border border-blush-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-[22px] text-ink-900">Delivery or pickup</h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {(
                [
                  { id: "delivery", icon: Truck, title: "Local delivery", note: `$${BUSINESS.deliveryFee} · free over $${BUSINESS.freeDeliveryOver}` },
                  { id: "pickup", icon: Package, title: "Pickup", note: "Ready during shop hours" },
                ] as const
              ).map(({ id, icon: Icon, title, note }) => {
                const selected = details.method === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => update("method", id)}
                    aria-pressed={selected}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200",
                      selected ? "border-wine-600 bg-wine-50 shadow-[0_0_0_1px_var(--color-wine-600)]" : "border-blush-300 bg-white hover:border-wine-400",
                    )}
                  >
                    <Icon className={cn("size-5 shrink-0", selected ? "text-wine-600" : "text-ink-400")} strokeWidth={1.6} />
                    <span>
                      <span className="block text-sm font-medium text-ink-900">{title}</span>
                      <span className="block text-[12px] text-ink-500">{note}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {details.method === "delivery" ? (
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Street address" error={errors.address} className="sm:col-span-2">
                  <input className="field" value={details.address} onChange={(e) => update("address", e.target.value)} placeholder="1234 Grand Ave, Apt 2" autoComplete="street-address" aria-invalid={!!errors.address} />
                </Field>
                <Field label="City" error={errors.city}>
                  <select className="field" value={details.city} onChange={(e) => update("city", e.target.value)} aria-invalid={!!errors.city}>
                    <option value="">Choose a city</option>
                    {BUSINESS.serviceArea.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                    <option value="Other">Somewhere else (call me)</option>
                  </select>
                </Field>
                <Field label="Recipient name (optional)" hint="Leave blank if it’s for you.">
                  <input className="field" value={details.recipientName} onChange={(e) => update("recipientName", e.target.value)} placeholder="Who are we surprising?" />
                </Field>
                <Field label="Recipient phone (optional)" className="sm:col-span-2">
                  <input type="tel" className="field" value={details.recipientPhone} onChange={(e) => update("recipientPhone", e.target.value)} placeholder="So we can ring the doorbell" />
                </Field>
              </div>
            ) : (
              <p className="mt-5 rounded-xl bg-blush-50 p-4 text-[14px] text-ink-600">
                {BUSINESS.hours.map((row) => (
                  <span key={row.days} className="block">
                    <strong className="font-medium text-ink-900">{row.days}:</strong> {row.time}
                  </span>
                ))}
                <span className="mt-1 block">We’ll text you when your arrangement is wrapped and ready.</span>
              </p>
            )}
          </section>

          {/* Date & card */}
          <section className="rounded-3xl border border-blush-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-[22px] text-ink-900">Date, time & card message</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Date" error={errors.date} hint={`Same-day orders must be placed before ${BUSINESS.cutoff}.`}>
                <input type="date" className="field" min={todayISO()} value={details.date} onChange={(e) => update("date", e.target.value)} aria-invalid={!!errors.date} />
              </Field>
              <Field label="Time window" error={errors.window}>
                <select className="field" value={details.window} onChange={(e) => update("window", e.target.value)} aria-invalid={!!errors.window}>
                  <option value="">Choose a window</option>
                  {WINDOWS.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </Field>
              <Field label="Card message (optional)" hint="We’ll handwrite it for you." className="sm:col-span-2">
                <textarea className="field" rows={3} maxLength={240} value={details.cardMessage} onChange={(e) => update("cardMessage", e.target.value)} placeholder="Happy anniversary, my love…" />
              </Field>
            </div>
          </section>

          {/* Add-ons */}
          <section className="rounded-3xl border border-blush-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-[22px] text-ink-900">Make it extra special</h2>
            <p className="mt-1 text-[14px] text-ink-500">Optional add-ons for this order.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {ADDONS.map((addon) => {
                const selected = addons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={selected}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-200",
                      selected ? "border-wine-600 bg-wine-50 shadow-[0_0_0_1px_var(--color-wine-600)]" : "border-blush-300 bg-white hover:border-wine-400",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors", selected ? "border-wine-600 bg-wine-600 text-white" : "border-blush-300 bg-white")}>
                        {selected && <Check className="size-3.5" strokeWidth={3} />}
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-ink-900">{addon.name}</span>
                        <span className="block text-[12px] text-ink-500">{addon.note}</span>
                      </span>
                    </span>
                    <span className="text-sm font-medium tabular-nums text-wine-700">+${addon.price}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="self-start rounded-3xl border border-blush-200 bg-white p-6 shadow-card lg:sticky lg:top-24 lg:p-8">
          <h2 className="font-display text-[22px] text-ink-900">Your order</h2>
          <ul className="mt-4 divide-y divide-blush-200">
            {items.map((item) => {
              const product = productBySlug(item.slug);
              if (!product) return null;
              return (
                <li key={`${item.slug}-${item.size}`} className="flex items-center gap-3 py-3">
                  <img src={product.image} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink-900">{product.name}</span>
                    <span className="block text-[12px] text-ink-500">{sizeLabel(item.size)} · Qty {item.qty}</span>
                  </span>
                  <span className="text-sm tabular-nums text-ink-800">{formatPrice(priceForSize(product.price, item.size) * item.qty)}</span>
                </li>
              );
            })}
          </ul>
          {addons.length > 0 && (
            <ul className="mt-2 space-y-1 border-t border-blush-200 pt-3 text-[13px] text-ink-600">
              {addons.map((id) => {
                const addon = ADDONS.find((item) => item.id === id);
                return addon ? (
                  <li key={id} className="flex justify-between">
                    <span>+ {addon.name}</span>
                    <span className="tabular-nums">${addon.price}</span>
                  </li>
                ) : null;
              })}
            </ul>
          )}
          <div className="mt-4 border-t border-blush-200 pt-4">
            <SummaryRows subtotal={subtotal} addons={addonTotal} delivery={delivery} total={total} />
          </div>
          <Button type="submit" size="lg" full className="mt-6">
            <Lock className="size-4" /> Place Order · {formatPrice(total)}
          </Button>
          <p className="mt-3 text-center text-[12px] text-ink-500">
            No payment is taken online. Pay on delivery, at pickup, or by card over the phone.
          </p>
        </aside>
      </form>
    </Container>
  );
}
