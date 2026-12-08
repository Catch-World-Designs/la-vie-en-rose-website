import { useState } from "react";
import { Expand } from "lucide-react";
import { CtaBand, PageHero } from "@/components/PageHero";
import { Lightbox } from "@/components/Overlays";
import { SocialLinks } from "@/components/SocialLinks";
import { Container, Reveal } from "@/components/ui";
import { GALLERY, GALLERY_CATEGORIES, type GalleryCategory } from "@/data/catalog";
import { cn } from "@/utils/cn";

type Filter = GalleryCategory | "All";

export function GalleryPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = filter === "All" ? GALLERY : GALLERY.filter((item) => item.category === filter);
  const filters: Filter[] = ["All", ...GALLERY_CATEGORIES];
  const countFor = (name: Filter) => (name === "All" ? GALLERY.length : GALLERY.filter((item) => item.category === name).length);

  const changeFilter = (next: Filter) => {
    setOpen(null);
    setFilter(next);
  };

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A Look Inside Our World of Flowers"
        subtitle="Bouquets, wedding florals, gift boxes and quiet moments at the workbench. Every photo is from a real arrangement we made for someone like you."
        crumbs={[{ label: "Home", to: "/" }, { label: "Gallery" }]}
      />

      <div className="sticky top-[76px] z-20 border-b border-blush-200 bg-cream/95 backdrop-blur-md">
        <Container>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-3 sm:mx-0 sm:px-0">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => changeFilter(name)}
                aria-pressed={filter === name}
                className={cn(
                  "shrink-0 cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-200 active:scale-95",
                  filter === name
                    ? "border-wine-600 bg-wine-600 text-white"
                    : "border-blush-300 bg-white text-ink-700 hover:border-wine-500 hover:text-wine-700",
                )}
              >
                {name} <span className={cn("ml-1 tabular-nums", filter === name ? "text-blush-200" : "text-ink-400")}>{countFor(name)}</span>
              </button>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-12 lg:py-16">
        <div key={filter} className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5 animate-fade-in">
          {items.map((item, index) => (
            <button
              key={item.src + item.caption}
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Open photo: ${item.caption}`}
              className="group relative mb-4 block w-full break-inside-avoid cursor-pointer overflow-hidden rounded-2xl bg-blush-100 shadow-card animate-fade-up lg:mb-5"
              style={{ animationDelay: `${Math.min(index, 12) * 40}ms` }}
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="pointer-events-none absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-cream/90 text-wine-700 opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
                <Expand className="size-4" />
              </span>
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left opacity-0 translate-y-2 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="font-display text-[17px] leading-tight text-cream">{item.caption}</span>
                <span className="shrink-0 rounded-full bg-cream/90 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-wine-700">
                  {item.category}
                </span>
              </span>
            </button>
          ))}
        </div>
      </Container>

      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}

      <section className="border-t border-blush-200 bg-blush-100 py-14">
        <Container>
          <Reveal className="flex flex-col items-center gap-5 text-center">
            <p className="font-script text-[38px] leading-none text-wine-600">Follow along for daily blooms</p>
            <h2 className="font-display text-[26px] text-ink-900">New arrangements, behind-the-scenes moments and seasonal favourites.</h2>
            <SocialLinks className="border border-wine-600/30 text-wine-700 hover:bg-wine-600 hover:text-white" />
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
