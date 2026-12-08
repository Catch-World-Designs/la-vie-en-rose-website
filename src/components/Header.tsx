import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Heart, Mail, Menu, Phone, Search, ShoppingBag, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button, Container, IconButton } from "./ui";
import { Link } from "@/lib/router";
import { useEscape, useLockBody, useStore } from "@/lib/store";
import { BUSINESS, OCCASIONS } from "@/data/catalog";
import { cn } from "@/utils/cn";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Occasions", to: "/occasions" },
  { label: "About Us", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

const ICON_BUTTON =
  "relative inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-ink-700 transition-all duration-200 hover:bg-wine-50 hover:text-wine-700 active:scale-95";

function isActive(path: string, to: string) {
  return to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`);
}

export function Header({ path }: { path: string }) {
  const { count, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useLockBody(menuOpen);
  useEscape(menuOpen, closeMenu);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  const linkClass = (to: string) =>
    cn(
      "relative flex h-11 items-center gap-1 rounded-full px-3.5 text-[15px] font-medium tracking-wide transition-colors duration-200 hover:text-wine-700",
      isActive(path, to) ? "text-wine-700" : "text-ink-700",
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-cream transition-[box-shadow,border-color] duration-300",
        scrolled ? "border-blush-200 shadow-[0_10px_30px_-18px_rgba(61,21,31,0.35)]" : "border-blush-100",
      )}
    >
      <Container className="flex h-[76px] items-center justify-between gap-4 lg:gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.slice(0, 2).map((item) => (
            <Link key={item.to} to={item.to} className={linkClass(item.to)} aria-current={isActive(path, item.to) ? "page" : undefined}>
              {item.label}
              <Underline show={isActive(path, item.to)} />
            </Link>
          ))}

          {/* Occasions mega dropdown */}
          <div className="group relative">
            <Link
              to="/occasions"
              className={linkClass("/occasions")}
              aria-haspopup="true"
              aria-current={isActive(path, "/occasions") ? "page" : undefined}
            >
              Occasions
              <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
              <Underline show={isActive(path, "/occasions")} />
            </Link>
            <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-1 opacity-0 transition-all duration-200 ease-out group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="w-[640px] -translate-y-1 rounded-2xl border border-blush-200 bg-white p-3 shadow-lift transition-transform duration-200 group-hover:translate-y-0">
                <div className="grid grid-cols-3 gap-1">
                  {OCCASIONS.map((occasion) => (
                    <Link
                      key={occasion.slug}
                      to={`/occasions/${occasion.slug}`}
                      className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-blush-50"
                    >
                      <img src={occasion.image} alt="" className="size-12 shrink-0 rounded-lg object-cover" />
                      <span className="min-w-0">
                        <span className="block truncate font-display text-[15px] text-ink-900">{occasion.short}</span>
                        <span className="block truncate text-[12px] text-ink-500">{occasion.tagline}</span>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between rounded-xl bg-cream px-4 py-3">
                  <span className="text-sm text-ink-600">Not sure which to choose? We’ll help you pick.</span>
                  <Link to="/contact" className="shrink-0 text-sm font-medium text-wine-700 hover:underline">
                    Ask us
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {NAV.slice(3).map((item) => (
            <Link key={item.to} to={item.to} className={linkClass(item.to)} aria-current={isActive(path, item.to) ? "page" : undefined}>
              {item.label}
              <Underline show={isActive(path, item.to)} />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <IconButton label="Search flowers" onClick={() => setSearchOpen(true)}>
            <Search className="size-5" strokeWidth={1.8} />
          </IconButton>
          <Link
            to="/shop?view=wishlist"
            aria-label={`Wishlist, ${wishlist.length} saved`}
            title="Wishlist"
            className={cn(ICON_BUTTON, "hidden sm:inline-flex")}
          >
            <Heart className="size-5" strokeWidth={1.8} />
            {wishlist.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-wine-500 text-[10px] font-semibold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart, ${count} items`}
            title="Cart"
            className={ICON_BUTTON}
          >
            <ShoppingBag className="size-5" strokeWidth={1.8} />
            {count > 0 && (
              <span
                key={count}
                className="absolute -right-0.5 -top-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-wine-600 px-1 text-[10px] font-semibold text-white animate-pop"
              >
                {count}
              </span>
            )}
          </button>
          <IconButton label="Open menu" onClick={() => setMenuOpen(true)} className="lg:hidden">
            <Menu className="size-5" strokeWidth={1.8} />
          </IconButton>
        </div>
      </Container>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-ink-900/55 backdrop-blur-sm animate-fade-in" onClick={closeMenu} />
          <div className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-cream shadow-lift animate-slide-right">
            <div className="flex h-[76px] items-center justify-between border-b border-blush-200 px-5">
              <span className="font-display text-xl text-ink-900">Menu</span>
              <IconButton label="Close menu" onClick={closeMenu}>
                <X className="size-5" />
              </IconButton>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-5">
              <ul className="space-y-1">
                {NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={closeMenu}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 font-display text-[22px] transition-colors hover:bg-blush-100",
                        isActive(path, item.to) ? "text-wine-700" : "text-ink-900",
                      )}
                    >
                      {item.label}
                      <ArrowRight className="size-4 text-wine-400" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/shop?view=wishlist"
                    onClick={closeMenu}
                    className="flex items-center justify-between rounded-xl px-4 py-3 font-display text-[22px] text-ink-900 transition-colors hover:bg-blush-100"
                  >
                    <span className="flex items-center gap-3">
                      <Heart className="size-5 text-wine-500" strokeWidth={1.6} />
                      Wishlist
                    </span>
                    {wishlist.length > 0 && (
                      <span className="rounded-full bg-wine-600 px-2.5 py-0.5 font-body text-[13px] font-medium text-white tabular-nums">
                        {wishlist.length}
                      </span>
                    )}
                  </Link>
                </li>
              </ul>
              <p className="mb-2 mt-7 px-4 text-[12px] font-medium uppercase tracking-[0.24em] text-wine-600">Shop by occasion</p>
              <ul className="grid grid-cols-2 gap-2 px-1">
                {OCCASIONS.map((occasion) => (
                  <li key={occasion.slug}>
                    <Link
                      to={`/occasions/${occasion.slug}`}
                      onClick={closeMenu}
                      className="flex items-center gap-2.5 rounded-xl border border-blush-200 bg-white p-2 text-[13px] leading-tight text-ink-800 transition-colors hover:border-wine-300"
                    >
                      <img src={occasion.image} alt="" className="size-10 shrink-0 rounded-lg object-cover" />
                      {occasion.short}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="space-y-3 border-t border-blush-200 p-5 text-sm">
              <a href={BUSINESS.phoneHref} className="flex items-center gap-3 text-ink-800">
                <Phone className="size-4 text-wine-600" /> {BUSINESS.phone}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-3 text-ink-800">
                <Mail className="size-4 text-wine-600" /> {BUSINESS.email}
              </a>
              <Button to="/shop" full onClick={closeMenu}>
                Shop Flowers
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Underline({ show }: { show: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-wine-600 transition-transform duration-300 ease-out",
        show ? "scale-x-100" : "scale-x-0",
      )}
    />
  );
}
