import { ArrowRight, Flower2, HeartHandshake, Palette, Pencil, ShieldCheck, Smile, Sparkles, Truck } from "lucide-react";
import { RoseArt } from "@/components/Logo";
import { CtaBand, PageHero } from "@/components/PageHero";
import { Button, Container, Eyebrow, Reveal } from "@/components/ui";
import { Link } from "@/lib/router";
import { BUSINESS, IMAGES } from "@/data/catalog";

const VALUES = [
  { icon: Flower2, title: "Premium Quality", text: "We hand-select every stem from trusted growers, so your flowers arrive fresh, fragrant and full of life." },
  { icon: Palette, title: "Custom Designs", text: "Have a colour, a memory or a mood in mind? We design around you, never from a template." },
  { icon: Truck, title: "Reliable Delivery", text: "Same-day delivery across the East Bay, handled with care and right on time, every time." },
  { icon: Smile, title: "Customer Happiness", text: "Your satisfaction is our priority. If something isn’t perfect, we make it right." },
];

const STEPS = [
  { icon: Sparkles, title: "Choose", text: "Pick a bouquet from our shop, or tell us about the occasion and the person you’re celebrating." },
  { icon: Pencil, title: "We craft", text: "Our florists hand-tie your arrangement fresh on the day, matching the colours, style and size you chose." },
  { icon: HeartHandshake, title: "We deliver", text: "Your flowers arrive wrapped and ready with a handwritten card, or waiting for you at pickup." },
];

const STATS = [
  { value: "100%", label: "Hand-tied to order" },
  { value: "1 PM", label: "Same-day delivery cutoff" },
  { value: "6", label: "Occasions we design for" },
  { value: "4.9★", label: "Average customer rating" },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Crafting Beauty with Passion"
        subtitle="A small Bay Area flower studio devoted to big feelings and the little details that make a bouquet unforgettable."
        crumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
        image={IMAGES.about}
        imageAlt="Florist arranging pink roses at the workbench"
      />

      {/* Story */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <RoseArt className="pointer-events-none absolute -right-10 top-10 h-[320px] w-auto -scale-x-100 text-wine-600 opacity-[0.08]" />
        <Container className="relative">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
                <img src={IMAGES.arch} alt="Bride holding a blush and ivory rose bouquet" loading="lazy" className="size-full object-cover" />
              </div>
              <p className="absolute -bottom-6 right-4 -rotate-3 rounded-2xl bg-cream px-6 py-4 font-script text-[30px] leading-none text-wine-600 shadow-card sm:text-[34px]">
                Because every moment
                <br />
                deserves flowers <span className="text-[22px]">♥</span>
              </p>
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow>How it began</Eyebrow>
              <h2 className="font-display text-[30px] leading-[1.12] text-ink-900 md:text-[40px]">
                It started with a single bouquet
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-ink-600">
                <p>
                  La Vie en Rose Flowers LLC began the way most love stories do — with a single bouquet. What started as
                  arranging flowers for family celebrations and friends’ weddings grew into a calling: creating
                  arrangements that say what words cannot.
                </p>
                <p>
                  Every bouquet that leaves our studio is hand-tied to order. We choose stems by hand each morning,
                  design around your occasion, and wrap everything with the same care we’d give our own loved ones.
                </p>
                <p>
                  From a dozen red roses on Valentine’s Day to a bridal bouquet for the walk down the aisle, we’re
                  honoured to be part of your most beautiful moments.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/shop">
                  Shop Our Flowers <ArrowRight className="size-4" />
                </Button>
                <Button to="/gallery" variant="outline">
                  See the Gallery
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-blush-100 py-16 lg:py-24">
        <Container>
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow className="justify-center">What we stand for</Eyebrow>
            <h2 className="font-display text-[30px] leading-tight text-ink-900 md:text-[40px]">Four promises we make to every customer</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 80} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-blush-200 bg-white p-6 shadow-card transition-transform duration-300 hover:-translate-y-1">
                  <span className="flex size-12 items-center justify-center rounded-full bg-wine-50 text-wine-600">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-display text-[21px] text-ink-900">{title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-24">
        <Container>
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow className="justify-center">How it works</Eyebrow>
            <h2 className="font-display text-[30px] leading-tight text-ink-900 md:text-[40px]">From our hands to theirs, in three simple steps</h2>
          </Reveal>
          <ol className="grid gap-6 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <Reveal delay={index * 100} className="relative h-full rounded-2xl border border-blush-200 bg-white p-7 shadow-card">
                  <span className="absolute right-6 top-5 font-display text-[44px] leading-none text-blush-200">0{index + 1}</span>
                  <span className="flex size-12 items-center justify-center rounded-full bg-wine-600 text-cream">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-display text-[22px] text-ink-900">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Stats */}
      <section className="border-y border-wine-700/30 bg-wine-700 py-10 text-cream">
        <Container>
          <dl className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-[34px] leading-none tabular-nums text-cream md:text-[40px]">{stat.value}</dd>
                <dd className="mt-2 text-[13px] uppercase tracking-[0.18em] text-blush-200">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Guarantee */}
      <section className="py-16 lg:py-20">
        <Container>
          <Reveal className="flex flex-col items-center gap-6 rounded-3xl bg-white p-8 text-center shadow-card md:flex-row md:text-left lg:p-10">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-wine-50 text-wine-600">
              <ShieldCheck className="size-8" strokeWidth={1.4} />
            </span>
            <div className="flex-1">
              <h2 className="font-display text-[26px] text-ink-900">Our freshness promise</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">
                Every arrangement is made to last five to seven days with basic care. If yours doesn’t, send us a photo
                within 24 hours and we’ll replace it, no questions asked. Call{" "}
                <a href={BUSINESS.phoneHref} className="font-medium text-wine-700 underline-offset-4 hover:underline">
                  {BUSINESS.phone}
                </a>{" "}
                or{" "}
                <Link to="/contact" className="font-medium text-wine-700 underline-offset-4 hover:underline">
                  send us a message
                </Link>
                .
              </p>
            </div>
            <Button to="/contact" variant="outline" className="shrink-0">
              Contact Us
            </Button>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
