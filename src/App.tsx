import { useEffect } from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { TopBar } from "@/components/TopBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { CartDrawer } from "@/components/CartDrawer";
import { Toasts } from "@/components/Toasts";
import { BackToTop } from "@/components/Overlays";
import { StoreProvider } from "@/lib/store";
import { useRoute, type Route } from "@/lib/router";
import { occasionBySlug, productBySlug } from "@/data/catalog";
import { HomePage } from "@/pages/Home";
import { ShopPage } from "@/pages/Shop";
import { ProductPage } from "@/pages/ProductPage";
import { OccasionsPage } from "@/pages/Occasions";
import { AboutPage } from "@/pages/About";
import { GalleryPage } from "@/pages/Gallery";
import { ContactPage } from "@/pages/Contact";
import { CartPage, CheckoutPage } from "@/pages/Cart";
import { LegalPage } from "@/pages/Legal";
import { NotFound } from "@/pages/NotFound";

const BRAND = "La Vie en Rose Flowers LLC";

function titleFor(route: Route): string {
  const [root, child] = route.segments;
  switch (root) {
    case undefined:
      return `${BRAND} | Fresh Bouquets & Same-Day Flower Delivery in Oakland, CA`;
    case "shop":
      return route.query.get("view") === "wishlist" ? `Your Wishlist | ${BRAND}` : `Shop Fresh Flowers & Bouquets | ${BRAND}`;
    case "product": {
      const product = productBySlug(child ?? "");
      return product ? `${product.name} Bouquet | ${BRAND}` : `Arrangement | ${BRAND}`;
    }
    case "occasions": {
      const occasion = child ? occasionBySlug(child) : undefined;
      return occasion ? `${occasion.short} Flowers & Bouquets | ${BRAND}` : `Flowers for Every Occasion | ${BRAND}`;
    }
    case "about":
      return `About Us | ${BRAND}`;
    case "gallery":
      return `Flower Gallery | ${BRAND}`;
    case "contact":
      return `Contact Us | ${BRAND}`;
    case "cart":
      return `Your Cart | ${BRAND}`;
    case "checkout":
      return `Checkout | ${BRAND}`;
    case "privacy":
      return `Privacy Policy | ${BRAND}`;
    case "terms":
      return `Terms & Conditions | ${BRAND}`;
    default:
      return `Page Not Found | ${BRAND}`;
  }
}

function Page({ route }: { route: Route }) {
  const [root, child] = route.segments;
  switch (root) {
    case undefined:
      return <HomePage />;
    case "shop":
      return <ShopPage route={route} />;
    case "product":
      return <ProductPage slug={child ?? ""} />;
    case "occasions":
      return <OccasionsPage slug={child} />;
    case "about":
      return <AboutPage />;
    case "gallery":
      return <GalleryPage />;
    case "contact":
      return <ContactPage />;
    case "cart":
      return <CartPage />;
    case "checkout":
      return <CheckoutPage />;
    case "privacy":
      return <LegalPage kind="privacy" />;
    case "terms":
      return <LegalPage kind="terms" />;
    default:
      return <NotFound />;
  }
}

function Shell() {
  const route = useRoute();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
    document.title = titleFor(route);
  }, [route]);

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <Header path={route.path} />
      <main className="flex-1">
        <ErrorBoundary compact key={route.path}>
          <Page route={route} />
        </ErrorBoundary>
      </main>
      <Footer />
      <SearchOverlay />
      <CartDrawer />
      <Toasts />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </ErrorBoundary>
  );
}
