import { Flower2, HeartHandshake, Mail, Phone, Truck } from "lucide-react";
import { BUSINESS } from "@/data/catalog";
import { Container } from "./ui";
import { SocialLinks } from "./SocialLinks";

const PROMISES = [
  { icon: Truck, label: "Same Day & Local Delivery" },
  { icon: Flower2, label: "Fresh Flowers" },
  { icon: HeartHandshake, label: "Handcrafted with Love" },
];

export function TopBar() {
  return (
    <div className="bg-wine-700 text-cream">
      <Container className="flex h-10 items-center justify-between gap-4 text-[13px]">
        <ul className="hidden items-center gap-5 lg:flex">
          {PROMISES.map(({ icon: Icon, label }, index) => (
            <li key={label} className="flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="-ml-3 mr-1 text-blush-300/50">
                  |
                </span>
              )}
              <Icon className="size-3.5 text-blush-200" strokeWidth={1.8} />
              <span>{label}</span>
            </li>
          ))}
        </ul>

        <a
          href={BUSINESS.phoneHref}
          className="flex items-center gap-2 transition-colors hover:text-white lg:hidden"
        >
          <Phone className="size-3.5 text-blush-200" strokeWidth={1.8} />
          <span className="tabular-nums">{BUSINESS.phone}</span>
        </a>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${BUSINESS.email}`}
            className="hidden items-center gap-2 transition-colors hover:text-white sm:flex"
          >
            <Mail className="size-3.5 text-blush-200" strokeWidth={1.8} />
            <span>{BUSINESS.email}</span>
          </a>
          <span aria-hidden="true" className="hidden h-4 w-px bg-blush-300/40 sm:block" />
          <SocialLinks className="-my-1 size-8" iconClass="size-4" />
        </div>
      </Container>
    </div>
  );
}
