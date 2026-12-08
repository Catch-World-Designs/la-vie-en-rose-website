import { ArrowRight, Check, Gift, Sparkles } from "lucide-react";
import { CtaBand, PageHero } from "@/components/PageHero";
import { ProductCard, ProductMini } from "@/components/ProductCard";
import { Button, Container, Reveal } from "@/components/ui";
import { Link } from "@/lib/router";
import {
  ADDONS,
  OCCASIONS,
  occasionBySlug,
  productsFor,
  type Occasion,
} from "@/data/catalog";
import { cn } from "@/utils/cn";
import { NotFound } from "./NotFound";

const LABEL = "text-[12px] font-medium uppercase tracking-[0.2em] text-ink-500";

function scrollToOccasion(slug: string) {
  document.getElementById(`occasion-${slug}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Blooms({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-wine-200 bg-white px-3 py-1.5 text-[13px] text-wine-800">
          {item}
        </li>
      ))}
    </ul>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2.5 text-[15px] text-ink-700">
          <Check className="size-4 shrink-0 text-wine-600" strokeWidth={2.5} /> {item}
        </li>
      ))}
    </ul>
  );
}

function OccasionSection({ occasion, index }: { occasion: Occasion; index: number }) {
  const flip = index % 2 === 1;
  const products = productsFor(occasion.slug).slice(0, 3);

  return (
    <section
      id={`occasion-${occasion.slug}`}
      className="scroll-mt-36 border-b border-blush-200 py-14 last:border-0 lg:scroll-mt-32 lg:py-20"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className={cn("relative", flip && "lg:order-2")}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-blush-100 shadow-card">
              <img src={occasion.image} alt={occasion.alt} loading="lazy" className="size-full object-cover" />
            </div>
            <span className="absolute -bottom-4 left-6 rounded-full bg-wine-600 px-5 py-2.5 font-script text-[24px] leading-none text-cream shadow-button">
              {occasion.tagline}
            </span>
          </Reveal>

          <Reveal delay={100}>
            <p className={LABEL}>0{index + 1} — An occasion for flowers</p>
            <h2 className="mt-3 font-display text-[30px] leading-[1.12] text-ink-900 md:text-[40px]">{occasion.title}</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-600">{occasion.description}</p>
            <div className="mt-7 grid gap-7 sm:grid-cols-2">
              <div>
                <h3 className={LABEL}>Signature blooms</h3>
                <Blooms items={occasion.blooms} />
              </div>
              <div>
                <h3 className={LABEL}>Perfect for</h3>
                <CheckList items={occasion.moments} />
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={`/shop?occasion=${occasion.slug}`}>
                Shop {occasion.short} <ArrowRight className="size-4" />
              </Button>
              <Button to="/contact" variant="outline">
                Request a custom design
              </Button>
            </div>
          </Reveal>
        </div>

        {products.length > 0 && (
          <Reveal className="mt-12">
            <p className={LABEL}>Popular for {occasion.short.toLowerCase()}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductMini key={product.slug} product={product} />
              ))}
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}

export function OccasionsPage({ slug }: { slug?: string }) {
  const occasion = slug ? occasionBySlug(slug) : undefined;

  /* ---------------------------- Detail ---------------------------- */
  if (slug) {
    if (!occasion) return <NotFound />;
    const products = productsFor(occasion.slug);
    const others = OCCASIONS.filter((item) => item.slug !== occasion.slug);

    return (
      <>
        <PageHero
          eyebrow={occasion.tagline}
          title={occasion.title}
          subtitle={occasion.description}
          crumbs={[{ label: "Home", to: "/" }, { label: "Occasions", to: "/occasions" }, { label: occasion.short }]}
          image={occasion.image}
          imageAlt={occasion.alt}
        >
          <Button to={`/shop?occasion=${occasion.slug}`} size="lg">
            Shop {occasion.short} <ArrowRight className="size-4" />
          </Button>
          <Button to="/contact" size="lg" variant="outline">
            Request a custom design
          </Button>
        </PageHero>

        <Container className="py-14 lg:py-20">
          <div className="grid gap-10 rounded-3xl border border-blush-200 bg-white p-6 shadow-card sm:grid-cols-2 lg:grid-cols-3 lg:p-10">
            <Reveal>
              <Sparkles className="size-6 text-wine-600" strokeWidth={1.6} />
              <h2 className={LABEL + " mt-4"}>Signature blooms</h2>
              <Blooms items={occasion.blooms} />
            </Reveal>
            <Reveal delay={80}>
              <Check className="size-6 text-wine-600" strokeWidth={1.6} />
              <h2 className={LABEL + " mt-4"}>Perfect for</h2>
              <CheckList items={occasion.moments} />
            </Reveal>
            <Reveal delay={160} className="sm:col-span-2 lg:col-span-1">
              <Gift className="size-6 text-wine-600" strokeWidth={1.6} />
              <h2 className={LABEL + " mt-4"}>Popular add-ons</h2>
              <ul className="mt-3 space-y-2">
                {ADDONS.map((addon) => (
                  <li key={addon.id} className="flex items-baseline justify-between gap-3 text-[15px] text-ink-700">
                    <span>{addon.name}</span>
                    <span className="tabular-nums text-wine-700">${addon.price}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="mt-16 lg:mt-20">
            <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.24em] text-wine-600">The collection</p>
                <h2 className="font-display text-[30px] leading-tight text-ink-900 md:text-[38px]">
                  Loved for {occasion.short.toLowerCase()}
                </h2>
              </div>
              <Button to={`/shop?occasion=${occasion.slug}`} variant="outline" size="sm">
                View all {products.length} <ArrowRight className="size-4" />
              </Button>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product, index) => (
                <ProductCard key={product.slug} product={product} delay={index * 60} />
              ))}
            </div>
          </div>

          <Reveal className="mt-16 overflow-hidden rounded-3xl bg-wine-700 p-8 text-cream lg:mt-20 lg:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-script text-[36px] leading-none text-gold-light">Something special in mind?</p>
                <h2 className="mt-3 font-display text-[26px] leading-tight text-cream md:text-[32px]">
                  We’ll design a one-of-a-kind arrangement around your ideas.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button to="/contact" variant="onDark">
                  Tell us your vision
                </Button>
                <a
                  href="tel:+15105270441"
                  className="inline-flex h-12 items-center rounded-full border border-cream/40 px-7 text-sm font-medium text-cream transition-colors hover:bg-cream hover:text-wine-800"
                >
                  Call +1 (510) 527-0441
                </a>
              </div>
            </div>
          </Reveal>

          <div className="mt-16 lg:mt-20">
            <h2 className="font-display text-[26px] text-ink-900">Explore other occasions</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {others.map((item, index) => (
                <Reveal key={item.slug} delay={index * 50}>
                  <Link
                    to={`/occasions/${item.slug}`}
                    className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-wine-900 shadow-card"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-wine-900/90 via-wine-900/45 via-45% to-transparent to-85%" />
                    <span className="absolute inset-x-0 bottom-0 p-3 font-display text-[16px] leading-tight text-cream">
                      {item.short}
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
        <CtaBand />
      </>
    );
  }

  /* ---------------------------- Overview -------------------------- */
  return (
    <>
      <PageHero
        eyebrow="Shop by Occasion"
        title="Flowers for Every Moment"
        subtitle="Whatever you’re celebrating, we’ll handcraft something beautiful for it. Explore the occasions we love to design for."
        crumbs={[{ label: "Home", to: "/" }, { label: "Occasions" }]}
      />

      <div className="sticky top-[76px] z-20 border-b border-blush-200 bg-cream/95 backdrop-blur-md">
        <Container>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-3 sm:mx-0 sm:px-0">
            {OCCASIONS.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => scrollToOccasion(item.slug)}
                className="shrink-0 cursor-pointer rounded-full border border-blush-300 bg-white px-4 py-2 text-[13px] font-medium text-ink-700 transition-all duration-200 hover:border-wine-500 hover:text-wine-700 active:scale-95"
              >
                {item.short}
              </button>
            ))}
          </div>
        </Container>
      </div>

      {OCCASIONS.map((item, index) => (
        <OccasionSection key={item.slug} occasion={item} index={index} />
      ))}

      <CtaBand />
    </>
  );
}
