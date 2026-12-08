import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container, Eyebrow, Reveal, Stars } from "./ui";
import { TESTIMONIALS, type Testimonial } from "@/data/catalog";
import { cn } from "@/utils/cn";

function usePerView() {
  const [perView, setPerView] = useState(3);
  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setPerView(width < 640 ? 1 : width < 1280 ? 2 : 3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return perView;
}

function Card({ item }: { item: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-cream p-6 text-ink-800 shadow-lift">
      <div className="flex items-center justify-between">
        <Stars value={item.rating} size={15} />
        <Quote className="size-6 text-wine-200" fill="currentColor" strokeWidth={0} />
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed">“{item.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-wine-100 font-display text-base font-semibold text-wine-700">{item.name.charAt(0)}</span>
        <span>
          <span className="block text-sm font-semibold text-ink-900">{item.name}</span>
          <span className="block text-[12px] text-ink-500">{item.detail}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials({ image }: { image: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const perView = usePerView();
  const total = TESTIMONIALS.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((current) => (current + 1) % total), 6500);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const visible = Array.from({ length: perView }, (_, offset) => TESTIMONIALS[(index + offset) % total]);
  const arrow =
    "flex size-11 cursor-pointer items-center justify-center rounded-full border border-blush-200/60 text-cream transition-all duration-200 hover:bg-cream hover:text-wine-800 active:scale-95";

  return (
    <section
      className="relative overflow-hidden bg-wine-900 py-20 text-cream lg:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <img src={image} alt="" className="absolute inset-0 size-full object-cover opacity-50" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-r from-wine-900/92 via-wine-900/78 to-wine-900/60" />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.6fr] lg:items-center lg:gap-14">
          <Reveal>
            <Eyebrow light>What Our Customers Say</Eyebrow>
            <h2 className="font-display text-[36px] leading-[1.1] text-cream md:text-[44px]">
              Real People.
              <br />
              Real Love.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-blush-100/90">
              Our customers’ happiness means the world to us. Here’s what they have to say about their experience with
              La Vie en Rose Flowers LLC.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Stars value={5} size={16} className="text-gold-light" />
              <span className="text-sm text-blush-100">
                <strong className="font-semibold text-cream">4.9 / 5</strong> · 320+ happy customers
              </span>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <button type="button" aria-label="Previous reviews" className={arrow} onClick={() => setIndex((index - 1 + total) % total)}>
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" aria-label="Next reviews" className={arrow} onClick={() => setIndex((index + 1) % total)}>
                <ChevronRight className="size-5" />
              </button>
              <div className="ml-2 flex gap-1.5">
                {TESTIMONIALS.map((item, i) => (
                  <span
                    key={item.name}
                    className={cn("h-1.5 rounded-full transition-all duration-300", i === index ? "w-6 bg-cream" : "w-1.5 bg-cream/40")}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          <div className="min-w-0">
            <div key={`${index}-${perView}`} className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 animate-fade-up">
              {visible.map((item) => (
                <Card key={item.name} item={item} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
