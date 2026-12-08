import { Mail } from "lucide-react";
import { CtaBand, PageHero } from "@/components/PageHero";
import { Container, Reveal } from "@/components/ui";
import { Link } from "@/lib/router";
import { BUSINESS } from "@/data/catalog";

interface Section {
  heading: string;
  body: string[];
}

const PRIVACY: Section[] = [
  {
    heading: "Information we collect",
    body: [
      "When you place an order or contact us, we collect the details you provide: your name, email address, phone number, delivery or pickup details, the recipient’s name and address if you provide them, and your card message.",
      "We also remember your cart and wishlist on this device so you can pick up where you left off. We do not use that information for advertising.",
    ],
  },
  {
    heading: "How we use your information",
    body: [
      "We use your information to prepare and deliver your order, to confirm details by phone or email, to reply to your enquiries and to provide customer support.",
      "With your permission we may send you occasional updates about seasonal flowers or special offers. You can opt out at any time.",
    ],
  },
  {
    heading: "Sharing",
    body: [
      "We never sell your personal information. We share only what is needed to fulfil your order, for example the recipient’s address and phone number with our delivery drivers.",
    ],
  },
  {
    heading: "Cookies and local storage",
    body: [
      "This website stores your cart and wishlist in your browser’s local storage. We do not use third-party advertising trackers.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You may ask us to update, export or delete the personal information we hold about you at any time. Email us at the address below and we will respond within a reasonable timeframe.",
    ],
  },
];

const TERMS: Section[] = [
  {
    heading: "Orders and payment",
    body: [
      "All prices are shown in US dollars. Placing an order online is a request; your order is confirmed once we have reached you by phone or email.",
      "No payment is taken on this website. Payment is taken on delivery or pickup, or by card over the phone when we confirm your order.",
    ],
  },
  {
    heading: "Delivery and pickup",
    body: [
      `Same-day delivery is available on orders placed before ${BUSINESS.cutoff} within our East Bay delivery area. Delivery is $${BUSINESS.deliveryFee}, or free on orders over $${BUSINESS.freeDeliveryOver}.`,
      "Please make sure the delivery address and recipient details are accurate. If nobody is available, we will leave the arrangement in a safe place where possible, or contact you to arrange a re-delivery (a fee may apply).",
      "Pickup orders are ready during shop hours. We will let you know when your arrangement is wrapped and waiting.",
    ],
  },
  {
    heading: "Substitutions",
    body: [
      "Flowers are natural products and availability varies with the season. If a specific bloom is unavailable we will substitute flowers of equal or greater value in a similar colour and style. If you prefer, call us and we will discuss alternatives with you.",
    ],
  },
  {
    heading: "Cancellations and changes",
    body: [
      "For everyday arrangements, please contact us at least 24 hours before the scheduled delivery or pickup to change or cancel your order.",
      "Wedding and large event orders are governed by the separate proposal and deposit agreement we provide at the time of booking.",
    ],
  },
  {
    heading: "Freshness guarantee",
    body: [
      "Every arrangement is crafted to last. If your flowers arrive damaged or do not last as expected, please send us a photo within 24 hours and we will replace the arrangement or refund your order.",
    ],
  },
  {
    heading: "Privacy",
    body: [
      "We treat your personal information with care. Please see our Privacy Policy for details of how we collect, use and protect your information.",
    ],
  },
];

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const sections = kind === "privacy" ? PRIVACY : TERMS;
  const title = kind === "privacy" ? "Privacy Policy" : "Terms & Conditions";

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={title}
        subtitle={`Last updated January 2026. Plain-language details about how ${BUSINESS.legalName} handles your order and your information.`}
        crumbs={[{ label: "Home", to: "/" }, { label: title }]}
      />
      <Container className="max-w-3xl py-14 lg:py-20">
        <div className="space-y-10">
          {sections.map((section, index) => (
            <Reveal key={section.heading} delay={index * 40}>
              <h2 className="font-display text-[24px] text-ink-900">{section.heading}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-600">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start gap-4 rounded-2xl bg-blush-100 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-full bg-white text-wine-600">
              <Mail className="size-5" strokeWidth={1.6} />
            </span>
            <div>
              <p className="font-display text-[18px] text-ink-900">Questions about this policy?</p>
              <p className="text-[14px] text-ink-600">
                Email{" "}
                <a href={`mailto:${BUSINESS.email}`} className="font-medium text-wine-700 underline-offset-4 hover:underline">
                  {BUSINESS.email}
                </a>{" "}
                or call {BUSINESS.phone}.
              </p>
            </div>
          </div>
          <Link
            to={kind === "privacy" ? "/terms" : "/privacy"}
            className="text-sm font-medium text-wine-700 underline-offset-4 hover:underline"
          >
            {kind === "privacy" ? "Read our Terms & Conditions" : "Read our Privacy Policy"}
          </Link>
        </div>
      </Container>
      <CtaBand />
    </>
  );
}
