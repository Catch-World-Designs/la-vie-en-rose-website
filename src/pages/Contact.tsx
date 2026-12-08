import { useState, type FormEvent } from "react";
import { Clock, Mail, Phone, Send, Truck } from "lucide-react";
import { AccordionItem } from "@/components/Accordion";
import { CtaBand, PageHero } from "@/components/PageHero";
import { SocialLinks } from "@/components/SocialLinks";
import { Button, Container, Eyebrow, Reveal } from "@/components/ui";
import { Link } from "@/lib/router";
import { BUSINESS, FAQS, OCCASIONS } from "@/data/catalog";
import { cn } from "@/utils/cn";

interface FormState {
  name: string;
  email: string;
  phone: string;
  occasion: string;
  date: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: "", email: "", phone: "", occasion: "", date: "", message: "" };

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function InfoCard({ icon: Icon, label, children }: { icon: typeof Mail; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-blush-200 bg-white p-5 shadow-card">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-wine-50 text-wine-600">
        <Icon className="size-5" strokeWidth={1.6} />
      </span>
      <div className="min-w-0">
        <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-ink-500">{label}</p>
        <div className="mt-1 text-[16px] text-ink-900">{children}</div>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[13px] font-medium text-ink-700">
        {label}
        {error && <span className="ml-1.5 font-normal text-[#c0392b]">{error}</span>}
      </span>
      {children}
      {hint && !error && <span className="mt-1.5 block text-[12px] text-ink-500">{hint}</span>}
    </label>
  );
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (form.phone.trim() && form.phone.replace(/\D/g, "").length < 7) next.phone = "Please enter a valid phone number.";
    if (form.message.trim().length < 10) next.message = "Tell us a little more (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) {
      document.getElementById("contact-form")?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
      window.location.href = mailto; // static site: deliver through the visitor's email app
    }, 400);
  };

  const mailto = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `${form.occasion || "General enquiry"} — message from ${form.name}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "—"}\nOccasion: ${form.occasion || "General enquiry"}\nPreferred date: ${form.date || "—"}\n\n${form.message}`,
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="We’d Love to Hear From You"
        subtitle="Questions, custom orders, wedding florals or a same-day surprise — reach out and we’ll reply within one business day."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      >
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-wine-600/50 px-7 text-sm font-medium text-wine-700 transition-colors hover:bg-wine-600 hover:text-white"
        >
          <Phone className="size-4" /> Call {BUSINESS.phone}
        </a>
        <a
          href={`mailto:${BUSINESS.email}`}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-wine-600/50 px-7 text-sm font-medium text-wine-700 transition-colors hover:bg-wine-600 hover:text-white"
        >
          <Mail className="size-4" /> Email us
        </a>
      </PageHero>

      <Container className="py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="space-y-4">
            <Reveal>
              <InfoCard icon={Mail} label="Email us">
                <a href={`mailto:${BUSINESS.email}`} className="font-medium text-wine-700 underline-offset-4 hover:underline break-all">
                  {BUSINESS.email}
                </a>
                <p className="mt-1 text-[13px] text-ink-500">We reply within one business day, usually much sooner.</p>
              </InfoCard>
            </Reveal>
            <Reveal delay={60}>
              <InfoCard icon={Phone} label="Call or text">
                <a href={BUSINESS.phoneHref} className="font-medium text-wine-700 underline-offset-4 hover:underline tabular-nums">
                  {BUSINESS.phone}
                </a>
                <p className="mt-1 text-[13px] text-ink-500">Fastest way to reach us for same-day orders.</p>
              </InfoCard>
            </Reveal>
            <Reveal delay={120}>
              <InfoCard icon={Clock} label="Shop hours">
                {BUSINESS.hours.map((row) => (
                  <p key={row.days} className="flex justify-between gap-4 text-[15px]">
                    <span>{row.days}</span>
                    <span className="tabular-nums text-ink-600">{row.time}</span>
                  </p>
                ))}
              </InfoCard>
            </Reveal>
            <Reveal delay={180}>
              <InfoCard icon={Truck} label="Same-day delivery">
                <p className="text-[15px]">
                  Order by <strong className="font-semibold">{BUSINESS.cutoff}</strong> for delivery the same day.
                </p>
                <p className="mt-1 text-[13px] text-ink-500">
                  Oakland, Berkeley, Alameda, Emeryville, Piedmont and nearby East Bay neighbourhoods.
                </p>
              </InfoCard>
            </Reveal>
            <Reveal delay={240} className="flex items-center gap-4 pt-2">
              <span className="text-[13px] text-ink-500">Follow our latest work</span>
              <SocialLinks className="-ml-2 border border-blush-300 text-wine-700 hover:border-wine-600 hover:bg-wine-600 hover:text-white" />
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-blush-200 bg-white p-6 shadow-card sm:p-8 lg:p-10">
              {status === "sent" ? (
                <div className="flex flex-col items-center py-8 text-center animate-fade-up">
                  <span className="flex size-20 items-center justify-center rounded-full bg-wine-50 text-wine-600">
                    <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m8 12.5 2.5 2.5L16 9.5" />
                    </svg>
                  </span>
                  <h2 className="mt-6 font-display text-[30px] text-ink-900">Thank you, {form.name.split(" ")[0]}!</h2>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-600">
                    Your email app should open with your message pre-filled. Press Send to deliver it, or use the button
                    below if it didn’t open. Need an answer sooner? Call us at{" "}
                    <a href={BUSINESS.phoneHref} className="font-medium text-wine-700 underline-offset-4 hover:underline">
                      {BUSINESS.phone}
                    </a>
                    .
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Button href={mailto}>
                      <Send className="size-4" /> Open email app
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setForm(EMPTY);
                        setStatus("idle");
                      }}
                    >
                      Send another message
                    </Button>
                  </div>
                </div>
              ) : (
                <form id="contact-form" onSubmit={submit} noValidate>
                  <h2 className="font-display text-[28px] text-ink-900">Send us a message</h2>
                  <p className="mt-2 text-[15px] text-ink-500">
                    Tell us about your occasion, your budget and anything you have in mind. We’ll take it from there.
                  </p>
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" error={errors.name}>
                      <input
                        className="field"
                        value={form.name}
                        onChange={(event) => update("name", event.target.value)}
                        placeholder="Your name"
                        autoComplete="name"
                        aria-invalid={!!errors.name}
                      />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <input
                        type="email"
                        className="field"
                        value={form.email}
                        onChange={(event) => update("email", event.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                      />
                    </Field>
                    <Field label="Phone (optional)" error={errors.phone} hint="For same-day and custom orders.">
                      <input
                        type="tel"
                        className="field"
                        value={form.phone}
                        onChange={(event) => update("phone", event.target.value)}
                        placeholder="(510) 555-0123"
                        autoComplete="tel"
                        aria-invalid={!!errors.phone}
                      />
                    </Field>
                    <Field label="Occasion">
                      <select className="field" value={form.occasion} onChange={(event) => update("occasion", event.target.value)}>
                        <option value="">General enquiry</option>
                        {OCCASIONS.map((occasion) => (
                          <option key={occasion.slug} value={occasion.short}>
                            {occasion.short}
                          </option>
                        ))}
                        <option value="Custom arrangement">Custom arrangement</option>
                        <option value="Wedding consultation">Wedding consultation</option>
                      </select>
                    </Field>
                    <Field label="Preferred date (optional)" className="sm:col-span-2">
                      <input
                        type="date"
                        className="field"
                        min={todayISO()}
                        value={form.date}
                        onChange={(event) => update("date", event.target.value)}
                      />
                    </Field>
                    <Field label="Message" error={errors.message} className="sm:col-span-2">
                      <textarea
                        className="field"
                        rows={5}
                        value={form.message}
                        onChange={(event) => update("message", event.target.value)}
                        placeholder="Hi! I’d love a bouquet of pink roses delivered to my mum in Berkeley on Saturday…"
                        aria-invalid={!!errors.message}
                      />
                    </Field>
                  </div>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <Button type="submit" size="lg" disabled={status === "sending"}>
                      <Send className="size-4" />
                      {status === "sending" ? "Sending…" : "Send Message"}
                    </Button>
                    <p className="text-[13px] text-ink-500">
                      By sending, you agree to our{" "}
                      <Link to="/privacy" className="text-wine-700 underline-offset-4 hover:underline">
                        privacy policy
                      </Link>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>

      {/* FAQ */}
      <section className="border-t border-blush-200 bg-blush-50 py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <Eyebrow>Good to know</Eyebrow>
              <h2 className="font-display text-[30px] leading-tight text-ink-900 md:text-[38px]">Frequently asked questions</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-600">
                Delivery windows, pickup, custom designs and more. Can’t find your answer? We’re a quick call away.
              </p>
              <Button href={BUSINESS.phoneHref} variant="outline" className="mt-6">
                <Phone className="size-4" /> {BUSINESS.phone}
              </Button>
            </Reveal>
            <Reveal delay={100} className="border-t border-blush-200">
              <FaqList />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Service area */}
      <section className="py-16 lg:py-20">
        <Container>
          <Reveal className="rounded-3xl bg-wine-700 p-8 text-cream lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
              <div>
                <Eyebrow light>Local &amp; loving it</Eyebrow>
                <h2 className="font-display text-[28px] leading-tight text-cream md:text-[36px]">Proudly serving Oakland and the East Bay</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-blush-100/90">
                  We deliver six days a week and on Sunday afternoons. Outside these areas? Call us — we can often
                  arrange something special.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {BUSINESS.serviceArea.map((city) => (
                  <li key={city} className="rounded-full border border-cream/30 bg-cream/10 px-4 py-2 text-[14px] font-medium text-cream">
                    {city}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-b border-blush-200">
      {FAQS.map((faq, index) => (
        <AccordionItem
          key={faq.q}
          title={faq.q}
          open={open === index}
          onToggle={() => setOpen(open === index ? null : index)}
        >
          {faq.a}
        </AccordionItem>
      ))}
    </div>
  );
}
