import { BUSINESS } from "@/data/catalog";
import { cn } from "@/utils/cn";

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg {...svgProps} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg {...svgProps} className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9.2 20.5 12 10.4" />
      <path d="M10.3 15.2c1.1 1 2.7 1.2 4 .5 2.3-1.2 3.2-4.1 2-6.5C15 6.7 11.8 5.9 9.5 7.3c-2.6 1.5-3 5.6-.8 7.6" />
    </svg>
  );
}

export function SocialLinks({ className, iconClass }: { className?: string; iconClass?: string }) {
  return (
    <>
      {BUSINESS.socials.map((social) => (
        <a
          key={social.id}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          title={social.label}
          className={cn(
            "inline-flex size-9 cursor-pointer items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15 active:scale-95",
            className,
          )}
        >
          {social.id === "instagram" && <InstagramIcon className={cn("size-[18px]", iconClass)} />}
          {social.id === "facebook" && <FacebookIcon className={cn("size-[18px]", iconClass)} />}
          {social.id === "pinterest" && <PinterestIcon className={cn("size-[18px]", iconClass)} />}
        </a>
      ))}
    </>
  );
}
