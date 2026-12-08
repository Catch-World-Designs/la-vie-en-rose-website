import { ArrowRight, Flower2, Palette, Smile, Truck } from "lucide-react";
import { RoseArt, RoseMark } from "@/components/Logo";
import { Petals } from "@/components/Petals";
import { ProductCard } from "@/components/ProductCard";
import { Testimonials } from "@/components/Testimonials";
import { CtaBand } from "@/components/PageHero";
import { Button, Container, Eyebrow, Ornament, Reveal } from "@/components/ui";
import { Link } from "@/lib/router";
import { BUSINESS, IMAGES, OCCASIONS, PRODUCTS } from "@/data/catalog";

const PROMISES = [
  { icon: Flower2, title: "Fresh & Premium Flowers", text: "Hand-selected every morning" },
  { icon: Truck, title: "Same Day Delivery", text: `Order by ${BUSINESS.cutoff}` },
  { icon: Palette, title: "Custom Arrangements", text: "Designed around your ideas" },
];

const FEATURES = [
  { icon: Flower2, title: "Premium Quality", text: "Fresh, hand-selected flowers" },
  { icon: Palette, title: "Custom Designs", text: "Tailored to your vision" },
  { icon: Truck, title: "Reliable Delivery", text: "On time, every time" },
  { icon: Smile, title: "Customer Happiness", text: "Your satisfaction is our priority" },
];

/** Dark bottom-up gradient that keeps card titles readable on any photo. */
const CARD_OVERLAY = "absolute inset-0 bg-gradient-to-t from-wine-900/90 via-wine-900/45 via-45% to-transparent to-85%";

const HERO_BUTTON = "h-12 px-6 text-sm sm:h-14 sm:px-9 sm:text-[15px]";

function Hero() {
  return (
    <section className="grain relative overflow-hidden bg-cream">
      <RoseArt className="pointer-events-none absolute -left-16 bottom-0 h-[480px] w-auto text-wine-600 opacity-[0.1]" />
      <Petals />
      <Container className="relative">
        <div className="grid items-center gap-12 py-12 lg:grid-cols-[1.02fr_1fr] lg:gap-12 lg:py-16">
          <div className="animate-fade-up">
            <Eyebrow>
              Fresh Flowers <span className="text-wine-300">•</span> Beautiful Moments
            </Eyebrow>
            <h1 className="font-display text-[44px] leading-[1.02] text-ink-900 sm:text-[60px] lg:text-[66px]">
              La Vie en Rose
              <span className="block font-script text-[54px] font-normal leading-[1.08] text-wine-600 sm:text-[74px] lg:text-[80px]">
                Flowers LLC
              </span>
            </h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-600">
              More than just flowers — we create emotions, turning your special moments into unforgettable memories.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/shop" size="lg" className={HERO_BUTTON}>
                Shop Now <ArrowRight className="size-4" />
              </Button>
              <Button to="/occasions" size="lg" variant="outline" className={HERO_BUTTON}>
                Explore Occasions
              </Button>
            </div>
            <ul className="mt-10 grid max-w-lg grid-cols-3 gap-4 sm:gap-6">
              {PROMISES.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="flex size-10 items-center justify-center rounded-full bg-wine-50 text-wine-600">
                    <Icon className="size-[18px]" strokeWidth={1.6} />
                  </span>
                  <span className="mt-2.5 block text-[13px] font-medium leading-tight text-ink-900">{title}</span>
                  <span className="mt-0.5 block text-[12px] leading-tight text-ink-500">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush-100 shadow-lift sm:aspect-square lg:-mr-10 lg:aspect-auto lg:h-[600px]">
              <img
                src={IMAGES.hero}
                alt="Hand-tied bouquet of pink and cream roses wrapped in blush paper, resting on a cream armchair"
                fetchPriority="high"
                className="size-full object-cover object-[50%_62%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-900/35 via-transparent to-transparent" />

              <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-cream/95 px-4 py-2 text-[13px] font-medium text-wine-700 shadow-sm">
                <Truck className="size-4" strokeWidth={1.8} /> Same-day delivery
              </span>

              <p className="absolute right-5 top-14 flex rotate-6 flex-col items-center rounded-[48%_52%_55%_45%/60%_45%_55%_40%] bg-cream/80 px-6 py-5 font-script text-[32px] leading-[1.08] text-wine-700 backdrop-blur-[2px] sm:right-8 sm:text-[40px]">
                Flowers
                <span className="-ml-3">Speak</span>
                <span className="-ml-1">Louder</span>
                <span className="ml-2">Than Words</span>
                <span className="ml-6 text-[26px] text-wine-500">♥</span>
              </p>

              <div className="absolute bottom-5 left-5 rounded-2xl bg-cream/95 px-5 py-4 shadow-lift backdrop-blur animate-drift">
                <div className="flex items-center gap-3">
                  <RoseMark className="size-10 text-wine-600" />
                  <div>
                    <p className="font-display text-[19px] leading-none text-ink-900">La Vie en Rose</p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.4em] text-wine-600">Flowers LLC</p>
                  </div>
                </div>
                <p className="mt-2.5 text-[12px] text-ink-500">Hand-tied to order · Oakland, CA</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function OccasionsSection() {
  return (
    <section className="py-20 lg:py-24">
      <Container>
        <Reveal className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
          <h2 className="font-display text-[34px] leading-tight text-ink-900 md:text-[44px]">Shop by Occasion</h2>
          <Ornament className="mt-5" />
          <p className="mt-4 text-[16px] text-ink-600">Perfect Flowers for Every Moment</p>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {OCCASIONS.map((occasion, index) => (
            <Reveal key={occasion.slug} delay={index * 70}>
              <Link
                to={`/occasions/${occasion.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-wine-900 shadow-card"
              >
                <img
                  src={occasion.image}
                  alt={occasion.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span className={CARD_OVERLAY} />
                <span className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
                  <span className="block font-display text-[19px] leading-tight text-cream lg:text-[20px]">
                    {occasion.title}
                  </span>
                  <span className="mt-3 flex size-10 items-center justify-center rounded-full border border-cream/50 text-cream transition-all duration-300 group-hover:border-cream group-hover:bg-cream group-hover:text-wine-800">
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-blush-100">
      <div className="grid lg:grid-cols-[1.05fr_1fr_0.85fr]">
        <div className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-[580px]">
          <img
            src={IMAGES.about}
            alt="Florist arranging pink roses and eucalyptus at the workbench"
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
        </div>

        <div className="relative px-5 py-14 sm:px-10 lg:flex lg:flex-col lg:justify-center lg:py-20 lg:pl-14 lg:pr-12">
          <RoseArt className="pointer-events-none absolute -right-8 -top-8 h-[260px] w-auto text-wine-600 opacity-[0.12]" />
          <Reveal className="relative">
            <p className="font-script text-[42px] leading-none text-wine-600">About Us</p>
            <h2 className="mt-3 font-display text-[34px] leading-[1.12] text-ink-900 md:text-[42px]">
              Crafting Beauty
              <br />
              with Passion
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink-600">
              At La Vie en Rose Flowers LLC, we believe that flowers have the power to express what words cannot. Our
              handcrafted arrangements are designed with love, care, and attention to detail — because every occasion
              deserves something extraordinary.
            </p>
            <Button to="/about" className="mt-8">
              Our Story <ArrowRight className="size-4" />
            </Button>
          </Reveal>
        </div>

        <div className="border-t border-wine-200/50 px-5 py-10 sm:px-10 lg:flex lg:items-center lg:border-l lg:border-t-0 lg:px-10 lg:py-20">
          <ul className="grid w-full gap-7 sm:grid-cols-2 lg:grid-cols-1">
            {FEATURES.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <Reveal delay={index * 80} className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-wine-300 bg-blush-50 text-wine-600">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block font-display text-[18px] leading-tight text-ink-900">{title}</span>
                    <span className="block text-[13px] text-ink-600">{text}</span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FeaturedSection({ products }: { products: typeof PRODUCTS }) {
  return (
    <section className="py-20 lg:py-24">
      <Container>
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <Eyebrow>Featured Collection</Eyebrow>
            <h2 className="font-display text-[34px] leading-tight text-ink-900 md:text-[44px]">Our Most Loved Bouquets</h2>
            <p className="mt-3 flex items-center gap-2 text-[15px] text-ink-600">
              <ArrowRight className="size-4 text-wine-500" /> Handcrafted floral arrangements for every occasion
            </p>
          </div>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 border-b border-wine-300 pb-1 text-sm font-medium text-wine-700 transition-colors hover:border-wine-600"
          >
            View All
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-6 xl:gap-5">
          {products.map((product, index) => (
            <ProductCard key={product.slug} product={product} delay={index * 60} compact />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HomePage() {
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, 6);
  const testimonialImage = OCCASIONS.find((occasion) => occasion.slug === "celebrations")?.image ?? IMAGES.hero;

  return (
    <>
      <Hero />
      <OccasionsSection />
      <AboutSection />
      <FeaturedSection products={featured} />
      <Testimonials image={testimonialImage} />
      <CtaBand />
    </>
  );
}
