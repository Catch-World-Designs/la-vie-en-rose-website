import { ArrowRight, Flower2, Palette, Smile, Truck } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { CtaBand } from "@/components/PageHero";
import { Button, Container, Eyebrow, Ornament, Reveal } from "@/components/ui";
import { Link } from "@/lib/router";
import { IMAGES, OCCASIONS, PRODUCTS } from "@/data/catalog";

const PROMISES = [
  { icon: Flower2, title: "Fresh & Premium Flowers", text: "" },
  { icon: Truck, title: "Same Day Delivery", text: "" },
  { icon: Palette, title: "Custom Arrangements Available", text: "" },
];

const FEATURES = [
  { icon: Flower2, title: "Premium Quality", text: "Fresh, hand-selected flowers" },
  { icon: Palette, title: "Custom Designs", text: "Tailored to your vision" },
  { icon: Truck, title: "Reliable Delivery", text: "On time, every time" },
  { icon: Smile, title: "Customer Happiness", text: "Your satisfaction is our priority" },
];

/** Dark bottom-up gradient that keeps card titles readable on any photo. */
const CARD_OVERLAY = "absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 via-45% to-transparent to-80%";


function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden bg-cream lg:block">
      <div className="relative order-2 h-72 sm:h-96 lg:absolute lg:inset-0 lg:order-none lg:h-auto">
        <img
          src={IMAGES.hero}
          alt="Hand-tied bouquet of pink and cream garden roses wrapped in blush paper"
          fetchPriority="high"
          className="size-full object-cover object-[75%_50%]"
        />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-cream via-cream/80 via-35% to-transparent to-65% lg:block" />
      </div>
      <Container className="relative order-1">
        <div className="flex max-w-xl flex-col justify-center py-10 lg:min-h-[366px] animate-fade-up lg:py-10">
          <Eyebrow>
            Fresh Flowers <span className="text-wine-300">•</span> Beautiful Moments
          </Eyebrow>
          <h1 className="font-display text-[52px] font-medium leading-[0.98] text-ink-900 sm:text-[62px]">
            La Vie en Rose
            <span className="block font-script text-[56px] font-normal leading-[1.05] text-wine-600 sm:text-[68px]">Flowers LLC</span>
          </h1>
          <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-ink-700">
            More than just flowers, we create emotions, turning your special moments into unforgettable memories.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/shop" size="sm" className="h-10 px-7">
              Shop Now <ArrowRight className="size-3.5" />
            </Button>
            <Button to="/occasions" size="sm" variant="outline" className="h-10 px-7">
              Explore Occasions <ArrowRight className="size-3.5" />
            </Button>
          </div>
          <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] leading-tight text-ink-700">
            {PROMISES.map(({ icon: Icon, title }, index) => (
              <li key={title} className="flex items-center gap-2.5">
                {index > 0 && <span aria-hidden="true" className="-ml-2.5 mr-0 hidden h-6 w-px bg-ink-300 sm:block" />}
                <Icon className="size-4 shrink-0 text-wine-600" strokeWidth={1.5} />
                <span className="max-w-[110px]">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function OccasionsSection() {
  return (
    <section className="py-14 lg:py-[72px]">
      <Container>
        <Reveal className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
          <h2 className="font-display text-[34px] font-medium leading-tight text-ink-900 md:text-[44px]">Shop by Occasion</h2>
          <Ornament className="mt-5" />
          <p className="mt-4 font-display text-[16px] text-ink-600">Perfect Flowers for Every Moment</p>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {OCCASIONS.map((occasion, index) => (
            <Reveal key={occasion.slug} delay={index * 70}>
              <Link
                to={`/occasions/${occasion.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-md bg-wine-900 shadow-card"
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
    <section className="relative overflow-hidden bg-sand/60">
      <div className="grid lg:grid-cols-[1fr_1.05fr_0.85fr]">
        <div className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-[400px]">
          <img
            src={IMAGES.about}
            alt="Florist arranging pink roses and eucalyptus at the workbench"
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
        </div>

        <div className="relative px-5 py-14 sm:px-10 lg:flex lg:flex-col lg:justify-center lg:py-14 lg:pl-14 lg:pr-12">
          <Reveal className="relative">
            <p className="font-script text-[42px] leading-none text-wine-600">About Us</p>
            <h2 className="mt-3 font-display text-[34px] font-medium leading-[1.08] text-ink-900 md:text-[40px]">
              Crafting Beauty
              <br />
              with Passion
            </h2>
            <p className="mt-5 max-w-md text-[13px] leading-relaxed text-ink-600">
              At La Vie en Rose Flowers LLC, we believe that flowers have the power to express what words cannot. Our
              handcrafted arrangements are designed with love, care, and attention to detail — because every occasion
              deserves something extraordinary.
            </p>
            <Button to="/about" className="mt-8">
              Our Story <ArrowRight className="size-4" />
            </Button>
          </Reveal>
        </div>

        <div className="px-5 pb-12 sm:px-10 lg:flex lg:items-center lg:px-10 lg:py-14">
          <ul className="grid w-full gap-7 sm:grid-cols-2 lg:grid-cols-1">
            {FEATURES.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <Reveal delay={index * 80} className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-wine-300 bg-blush-50 text-wine-600">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block font-display text-[17px] font-semibold leading-tight text-ink-900">{title}</span>
                    <span className="block text-[11px] text-ink-600">{text}</span>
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
    <section className="py-14 lg:py-[72px]">
      <Container>
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <Eyebrow>Featured Collection</Eyebrow>
            <h2 className="font-display text-[34px] font-medium leading-tight text-ink-900 md:text-[44px]">Our Most Loved Bouquets</h2>
            <p className="mt-3 flex items-center gap-2 text-[12px] text-ink-600">
              <ArrowRight className="size-3.5 text-wine-500" /> Handcrafted floral arrangements for every occasion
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

function HeartBanner({ image }: { image: string }) {
  return (
    <section className="relative overflow-hidden bg-ink-900 text-white">
      <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/80 to-ink-900/40" />
      <Container className="relative py-14 lg:py-16">
        <Reveal className="max-w-md">
          <Eyebrow light>Made for life’s beautiful moments</Eyebrow>
          <h2 className="font-display text-[42px] font-medium leading-[1.02] md:text-[46px]">
            Flowers speak
            <span className="block font-script text-[46px] font-normal leading-[1.1] text-blush-200">from the heart.</span>
          </h2>
          <p className="mt-4 text-[12px] leading-relaxed text-white/85">
            From everyday gestures to once-in-a-lifetime celebrations, let us help you say it beautifully.
          </p>
          <Button to="/contact" size="sm" variant="onDark" className="mt-6 h-10 border border-white/70 bg-transparent px-7 text-white hover:bg-white hover:text-ink-900">
            Let’s Create Something Beautiful <ArrowRight className="size-3.5" />
          </Button>
        </Reveal>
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
      <HeartBanner image={testimonialImage} />
      <CtaBand />
    </>
  );
}
