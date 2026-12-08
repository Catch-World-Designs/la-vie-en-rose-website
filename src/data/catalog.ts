/** Images live in /public/images and are served relative to the site base (works on GitHub Pages). */
const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

const heroImg = img("hero-bouquet.jpg");
const aboutImg = img("florist-at-work.jpg");
const weddingImg = img("wedding-flowers.jpg");
const giftImg = img("gift-bouquet.jpg");
const pForever = img("forever-love.jpg");
const pBlushing = img("blushing-romance.jpg");
const pSunshine = img("sunshine-delight.jpg");
const pElegantWhite = img("elegant-white.jpg");
const pSweetPink = img("sweet-pink.jpg");
const pMixedLove = img("mixed-love.jpg");

/* ------------------------------------------------------------------ */
/* Business                                                            */
/* ------------------------------------------------------------------ */

export const BUSINESS = {
  name: "La Vie en Rose",
  legalName: "La Vie en Rose Flowers LLC",
  tagline: "Elegant Flowers  •  Lasting Impressions",
  email: "lavieenrose1396@gmail.com",
  phone: "+1 (510) 527-0441",
  phoneHref: "tel:+15105270441",
  city: "Oakland, CA",
  cutoff: "1:00 PM",
  deliveryFee: 12,
  freeDeliveryOver: 100,
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 6:00 PM" },
    { days: "Sunday", time: "10:00 AM – 4:00 PM" },
  ],
  serviceArea: [
    "Oakland",
    "Berkeley",
    "Alameda",
    "Emeryville",
    "Piedmont",
    "San Leandro",
    "Orinda",
    "Walnut Creek",
  ],
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
    { id: "pinterest", label: "Pinterest", href: "https://www.pinterest.com/" },
  ],
} as const;

export const IMAGES = {
  hero: heroImg,
  about: aboutImg,
  shop: heroImg,
  arch: weddingImg,
};

/* ------------------------------------------------------------------ */
/* Occasions                                                           */
/* ------------------------------------------------------------------ */

export type OccasionSlug = "romantic" | "weddings" | "birthdays" | "valentines" | "celebrations" | "gifts";

export interface Occasion {
  slug: OccasionSlug;
  title: string;
  short: string;
  tagline: string;
  image: string;
  alt: string;
  description: string;
  blooms: string[];
  moments: string[];
}

export const OCCASIONS: Occasion[] = [
  {
    slug: "romantic",
    title: "Romantic Bouquets & Lovers’ Flowers",
    short: "Romantic Bouquets",
    tagline: "Say it with roses",
    image: pForever,
    alt: "Dozen deep red roses wrapped in black paper with a burgundy ribbon",
    description:
      "From a single stem to a sweeping dozen, our romantic bouquets are designed to make hearts skip. Deep reds, soft blushes and fragrant garden roses, hand-tied, wrapped and delivered with care.",
    blooms: ["Red roses", "Garden roses", "Ranunculus", "Baby’s breath"],
    moments: ["Anniversaries", "Date nights", "First “I love you”", "Just because"],
  },
  {
    slug: "weddings",
    title: "Weddings",
    short: "Weddings",
    tagline: "Florals for your forever",
    image: weddingImg,
    alt: "Bride holding a blush and ivory rose bouquet with eucalyptus",
    description:
      "Bridal bouquets, boutonnieres, centerpieces and ceremony florals, designed around your palette, your venue and your love story. We work closely with every couple to bring their vision to life.",
    blooms: ["Peonies", "Garden roses", "Eucalyptus", "Calla lilies"],
    moments: ["Bridal bouquets", "Ceremony arches", "Reception centerpieces", "Bridal showers"],
  },
  {
    slug: "birthdays",
    title: "Birthdays",
    short: "Birthdays",
    tagline: "Bright blooms, big smiles",
    image: pSunshine,
    alt: "Sunflower and gerbera bouquet in a clear glass jar",
    description:
      "Bright, joyful arrangements that light up the room. Sunflowers, gerbera daisies and vibrant seasonal blooms, made to celebrate another beautiful year.",
    blooms: ["Sunflowers", "Gerbera daisies", "Yellow roses", "Statice"],
    moments: ["Milestone birthdays", "Surprise deliveries", "Birthday dinners", "Office celebrations"],
  },
  {
    slug: "valentines",
    title: "Valentine’s Day",
    short: "Valentine’s Day",
    tagline: "Roses say it best",
    image: giftImg,
    alt: "Red and cream roses in pink wrap beside a ribboned gift box",
    description:
      "The most romantic day of the year deserves the most beautiful roses. Classic red bouquets, heart-shaped keepsakes and sweet add-ons like chocolates and a handwritten card.",
    blooms: ["Long-stem red roses", "Pink roses", "Chocolates", "Satin ribbon"],
    moments: ["Valentine’s Day", "Galentine’s gifts", "Secret admirers", "Long-distance love"],
  },
  {
    slug: "celebrations",
    title: "Special Occasions & Celebrations",
    short: "Special Occasions",
    tagline: "For every milestone",
    image: pSweetPink,
    alt: "Pink roses and lisianthus in a round blush keepsake box",
    description:
      "Anniversaries, graduations, new babies, promotions, thank-yous and every milestone in between. A custom arrangement makes the moment unforgettable.",
    blooms: ["Ranunculus", "Lisianthus", "Stock", "Seasonal stems"],
    moments: ["Anniversaries", "Graduations", "New beginnings", "Congratulations"],
  },
  {
    slug: "gifts",
    title: "Gift Bouquets",
    short: "Gift Bouquets",
    tagline: "Ready to make a day",
    image: pMixedLove,
    alt: "Colourful garden bouquet of roses, dahlias and lavender in a glass vase",
    description:
      "Thoughtful, ready-to-gift bouquets paired with a plush bear, chocolates or a balloon. Beautifully wrapped and ready at the door for whenever you want to send a little joy.",
    blooms: ["Mixed roses", "Chrysanthemums", "Plush teddy", "Keepsake boxes"],
    moments: ["Get well soon", "Thank you", "New home", "Thinking of you"],
  },
];

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export type ColorId = "red" | "pink" | "white" | "yellow" | "purple" | "peach" | "mixed";

export const COLORS: { id: ColorId; label: string; hex: string }[] = [
  { id: "red", label: "Red", hex: "#b3122e" },
  { id: "pink", label: "Pink", hex: "#f0a3b6" },
  { id: "white", label: "White", hex: "#f6f1e8" },
  { id: "yellow", label: "Yellow", hex: "#f2c14e" },
  { id: "peach", label: "Peach & orange", hex: "#f29a6b" },
  { id: "purple", label: "Purple", hex: "#9b7bb8" },
  { id: "mixed", label: "Mixed", hex: "#e56b8f" },
];

export type Size = "standard" | "deluxe" | "premium";

export const SIZES: { id: Size; label: string; note: string; multiplier: number }[] = [
  { id: "standard", label: "Classic", note: "As pictured, beautifully generous", multiplier: 1 },
  { id: "deluxe", label: "Deluxe", note: "More blooms and upgraded greens", multiplier: 1.4 },
  { id: "premium", label: "Premium", note: "Our most lavish, oversized version", multiplier: 1.85 },
];

export function priceForSize(price: number, size: Size): number {
  const multiplier = SIZES.find((option) => option.id === size)?.multiplier ?? 1;
  return Math.round((price * multiplier) / 5) * 5;
}

export const sizeLabel = (size: Size) => SIZES.find((option) => option.id === size)?.label ?? "Classic";

export const formatPrice = (value: number) => `$${value.toLocaleString("en-US")}`;

export interface Product {
  slug: string;
  name: string;
  price: number;
  image: string;
  alt: string;
  occasions: OccasionSlug[];
  colors: ColorId[];
  description: string;
  flowers: string[];
  badge?: "Bestseller" | "Popular" | "New";
  rating: number;
  reviews: number;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    slug: "forever-love",
    name: "Forever Love",
    price: 75,
    image: pForever,
    alt: "Forever Love bouquet of red roses wrapped in black paper",
    occasions: ["romantic", "valentines"],
    colors: ["red"],
    description: "A dozen long-stem red roses wrapped in matte black paper. The classic way to say forever.",
    flowers: ["12 long-stem red roses", "Italian ruscus", "Baby’s breath", "Matte black wrap"],
    badge: "Bestseller",
    rating: 4.9,
    reviews: 86,
    featured: true,
  },
  {
    slug: "blushing-romance",
    name: "Blushing Romance",
    price: 65,
    image: pBlushing,
    alt: "Blushing Romance bouquet of pink garden roses and baby’s breath in pink wrap",
    occasions: ["romantic", "celebrations"],
    colors: ["pink", "white"],
    description: "Soft pink and cream roses with delicate greens in a romantic, garden-style hand-tied design.",
    flowers: ["Pink roses", "Cream spray roses", "Eucalyptus", "Satin ribbon"],
    rating: 4.8,
    reviews: 54,
    featured: true,
  },
  {
    slug: "sunshine-delight",
    name: "Sunshine Delight",
    price: 60,
    image: pSunshine,
    alt: "Sunshine Delight bouquet of sunflowers and gerberas in a glass jar",
    occasions: ["birthdays"],
    colors: ["yellow", "peach", "mixed"],
    description: "Sunflowers and bright seasonal blooms, made to turn any day into a celebration.",
    flowers: ["Sunflowers", "Seasonal filler flowers", "Bold garden greens"],
    rating: 4.9,
    reviews: 41,
    featured: true,
  },
  {
    slug: "elegant-white",
    name: "Elegant White",
    price: 80,
    image: pElegantWhite,
    alt: "Elegant White bouquet of white roses and ranunculus in a glass vase with a ribbon",
    occasions: ["weddings", "celebrations"],
    colors: ["white"],
    description: "Pure white roses with baby’s breath. Graceful, timeless and effortlessly elegant.",
    flowers: ["White roses", "Baby’s breath", "Soft ruscus", "Pearl-finish wrap"],
    rating: 4.8,
    reviews: 37,
    featured: true,
  },
  {
    slug: "sweet-pink",
    name: "Sweet Pink",
    price: 70,
    image: pSweetPink,
    alt: "Sweet Pink arrangement of pink roses in a round keepsake box",
    occasions: ["celebrations", "birthdays", "romantic"],
    colors: ["pink", "white"],
    description: "Pink roses nestled in a keepsake box and finished with a satin bow. A gift that needs no vase.",
    flowers: ["Pink roses", "Silken ribbon", "Keepsake box"],
    badge: "Popular",
    rating: 4.7,
    reviews: 32,
    featured: true,
  },
  {
    slug: "mixed-love",
    name: "Mixed Love",
    price: 56,
    image: pMixedLove,
    alt: "Mixed Love bouquet of pink roses, dahlias and lavender in a glass vase",
    occasions: ["gifts", "birthdays"],
    colors: ["mixed", "purple", "pink"],
    description: "A joyful garden mix of purple, pink and cream blooms for every “thinking of you” moment.",
    flowers: ["Purple roses", "Pink chrysanthemums", "Seasonal accents"],
    rating: 4.8,
    reviews: 29,
    featured: true,
  },
  {
    slug: "bridal-whisper",
    name: "Bridal Whisper",
    price: 120,
    image: weddingImg,
    alt: "Bridal Whisper bouquet of blush and ivory roses held by a bride",
    occasions: ["weddings"],
    colors: ["pink", "white"],
    description: "A soft, romantic bridal bouquet of blush and ivory roses with trailing greens.",
    flowers: ["Blush roses", "Ivory roses", "Seeded eucalyptus", "Silk-wrapped handle"],
    badge: "Popular",
    rating: 5,
    reviews: 18,
  },
  {
    slug: "velvet-heart",
    name: "Velvet Heart",
    price: 95,
    image: giftImg,
    alt: "Velvet Heart red and cream roses in pink wrap beside a ribboned gift box",
    occasions: ["valentines", "romantic", "gifts"],
    colors: ["red"],
    description: "Red roses paired with a wrapped keepsake gift. Valentine’s Day, perfected.",
    flowers: ["Red roses", "Wrapped keepsake gift", "Satin ribbon"],
    rating: 4.9,
    reviews: 64,
  },
];

export const productBySlug = (slug: string) => PRODUCTS.find((product) => product.slug === slug);
export const occasionBySlug = (slug: string) => OCCASIONS.find((occasion) => occasion.slug === slug);
export const productsFor = (slug: OccasionSlug) => PRODUCTS.filter((product) => product.occasions.includes(slug));
export const isOccasionSlug = (value: string | null | undefined): value is OccasionSlug =>
  !!value && OCCASIONS.some((occasion) => occasion.slug === value);

export const ADDONS: { id: string; name: string; price: number; note: string }[] = [
  { id: "chocolates", name: "Box of chocolates", price: 12, note: "Assorted Belgian-style pralines" },
  { id: "bear", name: "Plush teddy bear", price: 18, note: "Soft, huggable and adorable" },
  { id: "balloon", name: "Foil balloon", price: 6, note: "Love, birthday or congratulations" },
  { id: "vase", name: "Glass vase", price: 15, note: "So they can enjoy every stem" },
];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  name: string;
  detail: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah M.",
    detail: "Anniversary delivery",
    quote: "Absolutely stunning flowers! The bouquet was even more beautiful in person. Highly recommend.",
    rating: 5,
  },
  {
    name: "Jessica T.",
    detail: "Birthday bouquet",
    quote: "The best flower shop in town! Amazing service, quality and attention to detail. Will definitely order again!",
    rating: 5,
  },
  {
    name: "David R.",
    detail: "Valentine’s Day roses",
    quote: "Such a romantic and elegant arrangement. My partner loved it! Thank you for making our day extra special.",
    rating: 5,
  },
  {
    name: "Maya K.",
    detail: "Wedding florals",
    quote: "Our bridal bouquets were exactly what we dreamed of. Fresh, fragrant and beautifully arranged down to the last stem.",
    rating: 5,
  },
  {
    name: "Michael B.",
    detail: "Same-day delivery",
    quote: "Same-day delivery saved me! The roses arrived by noon and looked gorgeous. Great communication, too.",
    rating: 5,
  },
  {
    name: "Robert H.",
    detail: "Get-well bouquet",
    quote: "I sent a gift bouquet to a friend and she called me in tears of joy. Thoughtful wrapping and a lovely handwritten card.",
    rating: 5,
  },
];

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export type GalleryCategory = "Bouquets" | "Weddings" | "Arrangements" | "Gifts" | "Our Studio";

export interface GalleryItem {
  src: string;
  caption: string;
  category: GalleryCategory;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = ["Bouquets", "Weddings", "Arrangements", "Gifts", "Our Studio"];

export const GALLERY: GalleryItem[] = [
  { src: heroImg, caption: "Blush hand-tied bouquet", category: "Bouquets" },
  { src: weddingImg, caption: "The bride’s bouquet", category: "Weddings" },
  { src: pForever, caption: "A dozen red roses in black wrap", category: "Bouquets" },
  { src: pElegantWhite, caption: "White roses and ranunculus", category: "Arrangements" },
  { src: giftImg, caption: "Roses with a ribboned gift box", category: "Gifts" },
  { src: aboutImg, caption: "At the workbench", category: "Our Studio" },
  { src: pBlushing, caption: "Pink garden roses and baby’s breath", category: "Bouquets" },
  { src: pSunshine, caption: "Sunflowers in a glass jar", category: "Arrangements" },
  { src: pSweetPink, caption: "Pink roses in a keepsake box", category: "Gifts" },
  { src: pMixedLove, caption: "Garden mix with lavender", category: "Arrangements" },
];

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */

export const FAQS: { q: string; a: string }[] = [
  {
    q: "How do I place an order?",
    a: `Order directly from our shop page, call us at ${BUSINESS.phone}, or email ${BUSINESS.email}. For custom designs and wedding flowers, we recommend a quick call so we can understand exactly what you have in mind.`,
  },
  {
    q: "Do you offer same-day delivery?",
    a: `Yes. Orders placed before ${BUSINESS.cutoff} can usually be delivered the same day within our local East Bay delivery area. Call us for rush orders and we will do our very best.`,
  },
  {
    q: "Where do you deliver?",
    a: `We deliver throughout Oakland and nearby East Bay communities, including ${BUSINESS.serviceArea.slice(0, 4).join(", ")} and more. Not sure if you are in range? Give us a call.`,
  },
  {
    q: "Can I pick up my order instead?",
    a: "Of course. Local pickup is available during shop hours. Choose “Pickup” at checkout and we will have your arrangement wrapped and ready.",
  },
  {
    q: "Can I add a card message or a small gift?",
    a: "Absolutely. Every order can include a free handwritten card, and you can add chocolates, a plush teddy bear, a balloon or a vase at checkout.",
  },
  {
    q: "How far in advance should I book wedding flowers?",
    a: "Ideally three to six months before your date. We will set up a consultation, talk through your palette and venue, and put together a proposal that fits your budget.",
  },
  {
    q: "What if my flowers arrive damaged?",
    a: "We stand behind every arrangement. If something is not right, send us a photo within 24 hours and we will replace the bouquet or make it right.",
  },
];
