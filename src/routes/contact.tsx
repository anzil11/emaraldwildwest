import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Instagram,
  Facebook,
  Youtube,
  Send,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import hero from "@/assets/hero-4.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Emarald Wild West Resorts" },
      {
        name: "description",
        content:
          "Reserve your stay at Emarald Wild West Resorts, Kalankandy, Muthanga Wildlife Sanctuary, Wayanad. Call +91 87146 23662 or email info@emaraldwildwest.com.",
      },
      { property: "og:title", content: "Contact — Emarald Wild West Resorts" },
      {
        property: "og:description",
        content: "Get in touch to plan your jungle escape in Wayanad.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Ready to experience wildlife at its best?"
        subtitle="Send us a note or call — we'll craft the perfect stay for you."
        image={hero}
      />

      <section className="py-24 md:py-32" style={{ background: "var(--cream)" }}>
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="eyebrow">Reach the Retreat</div>
            <h2
              className="mt-5 font-display text-4xl md:text-5xl font-light text-balance"
              style={{ color: "var(--forest-deep)" }}
            >
              We'd love to hear from you.
            </h2>
            <p
              className="mt-4 text-lg"
              style={{ color: "color-mix(in oklab, var(--forest-deep) 70%, transparent)" }}
            >
              Whether it's a romantic escape, a family holiday or a corporate retreat, our team is
              ready to plan every detail.
            </p>

            <ul className="mt-10 space-y-6">
              {[
                {
                  Icon: MapPin,
                  title: "Address",
                  body: "emarald Wild West Resort, Kalankandy, Muthanga Wildlife Sanctuary, Wayanad",
                },
                {
                  Icon: Phone,
                  title: "Phone",
                  body: "+91 87146 23662  ·  +91 62354 98821",
                  href: "tel:+918714623662",
                },
                {
                  Icon: Mail,
                  title: "Email",
                  body: "info@emaraldwildwest.com",
                  href: "mailto:info@emaraldwildwest.com",
                },
                {
                  Icon: Globe,
                  title: "Website",
                  body: "www.emaraldwildwest.com",
                  href: "https://www.emaraldwildwest.com",
                },
              ].map((c) => (
                <li key={c.title} className="flex gap-4">
                  <div
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full"
                    style={{
                      background: "color-mix(in oklab, var(--ember) 12%, transparent)",
                      color: "var(--ember)",
                    }}
                  >
                    <c.Icon size={17} />
                  </div>
                  <div className="min-w-0">
                    <div
                      className="text-xs tracking-[0.22em] uppercase font-medium"
                      style={{ color: "var(--moss)" }}
                    >
                      {c.title}
                    </div>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="mt-1 block text-base link-underline"
                        style={{ color: "var(--forest-deep)" }}
                      >
                        {c.body}
                      </a>
                    ) : (
                      <div className="mt-1 text-base" style={{ color: "var(--forest-deep)" }}>
                        {c.body}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <div
                className="text-xs tracking-[0.22em] uppercase font-medium"
                style={{ color: "var(--moss)" }}
              >
                Follow us
              </div>
              <div className="mt-3 flex gap-3">
                {[
                  {
                    Icon: Instagram,
                    url: "https://www.instagram.com/wildwest.in?igsh=MWs4czUwaWQ4dm9sdw==",
                    label: "Instagram",
                  },
                  {
                    Icon: Facebook,
                    url: "https://www.facebook.com/emaraldwildwest",
                    label: "Facebook",
                  },
                  {
                    Icon: Youtube,
                    url: "https://www.youtube.com/@emaraldwildwest",
                    label: "YouTube",
                  },
                ].map(({ Icon, url, label }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full transition-all hover:scale-110"
                    style={{ background: "var(--forest-deep)", color: "var(--cream)" }}
                    aria-label={label}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <motion.form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-sm p-8 md:p-10"
              style={{
                background: "var(--forest-deep)",
                color: "var(--cream)",
                boxShadow: "var(--shadow-elegant)",
              }}
            >
              <div className="eyebrow" style={{ color: "var(--gold)" }}>
                Enquire
              </div>
              <h3 className="mt-4 font-display text-3xl md:text-4xl font-light">
                Plan your escape.
              </h3>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <Field label="Full Name" name="name" placeholder="Your name" required />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
                <Field label="Phone" name="phone" placeholder="+91" />
                <Field label="Guests" name="guests" placeholder="2 adults" />
                <div className="md:col-span-2">
                  <Field label="Check-in date" name="date" type="date" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[0.7rem] tracking-[0.28em] uppercase opacity-70">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your dream stay..."
                    className="mt-2 w-full bg-transparent border-b outline-none py-3 placeholder:opacity-50 focus:border-[var(--gold)] transition-colors"
                    style={{
                      borderColor: "color-mix(in oklab, var(--cream) 30%, transparent)",
                      color: "var(--cream)",
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={sent}
                className="btn-primary mt-9 disabled:opacity-70"
                style={{ background: sent ? "var(--moss)" : "var(--ember)", color: "var(--cream)" }}
              >
                {sent ? (
                  <>
                    Sent <CheckCircle2 size={14} />
                  </>
                ) : (
                  <>
                    Send Enquiry <Send size={14} />
                  </>
                )}
              </button>
              {sent && (
                <p className="mt-4 text-sm opacity-80">
                  Thank you — our team will reach out within 24 hours.
                </p>
              )}
            </motion.form>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[0.7rem] tracking-[0.28em] uppercase opacity-70">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full bg-transparent border-b outline-none py-3 placeholder:opacity-50 focus:border-[var(--gold)] transition-colors"
        style={{
          borderColor: "color-mix(in oklab, var(--cream) 30%, transparent)",
          color: "var(--cream)",
          colorScheme: "dark",
        }}
      />
    </label>
  );
}
