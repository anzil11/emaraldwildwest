import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail, Globe } from "lucide-react";
import { Logo } from "./Logo";

const socialLinks = [
  {
    icon: Instagram,
    url: "https://www.instagram.com/wildwest.in?igsh=MWs4czUwaWQ4dm9sdw==",
    label: "Instagram",
  },
  {
    icon: Facebook,
    url: "https://www.facebook.com/emaraldwildwest",
    label: "Facebook",
  },
  {
    icon: Youtube,
    url: "https://www.youtube.com/@emaraldwildwest",
    label: "YouTube",
  },
];

export function Footer() {
  return (
    <footer style={{ background: "var(--forest-deep)", color: "var(--cream)" }}>
      <div className="container-x py-20 grid gap-14 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          {/* <Logo light /> */}
          <img src="/em-removebg-preview.png" style={{ width: "120px" }} alt="" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed opacity-70">
            A unique jungle retreat in Wayanad, where untouched forests, fresh mountain air and
            remarkable wildlife create unforgettable moments.
          </p>

          <div className="mt-6 flex gap-3">
            {socialLinks.map(({ icon: Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full transition-all hover:scale-110"
                style={{
                  background: "color-mix(in oklab, var(--cream) 10%, transparent)",
                }}
                aria-label={label}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="eyebrow" style={{ color: "var(--gold)" }}>
            Explore
          </div>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Gallery", "/gallery"],
              ["FAQ", "/faq"],
              ["Contact", "/contact"],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="link-underline opacity-80 hover:opacity-100">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="eyebrow" style={{ color: "var(--gold)" }}>
            Experiences
          </div>
          <ul className="mt-5 space-y-3 text-sm opacity-80">
            <li>Peaceful Family Holidays</li>
            <li>Romantic Getaways</li>
            <li>Corporate Retreats</li>
            <li>Adventure Vacations</li>
          </ul>
        </div>

        <div>
          <div className="eyebrow" style={{ color: "var(--gold)" }}>
            Get in Touch
          </div>

          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
              <span className="opacity-80">Kalankandy, Muthanga Wildlife Sanctuary, Wayanad</span>
            </li>

            <li className="flex gap-3">
              <Phone size={16} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
              <span className="opacity-80">
                +91 87146 23662
                <br />
                +91 62354 98821
              </span>
            </li>

            <li className="flex gap-3">
              <Mail size={16} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
              <a href="mailto:info@emaraldwildwest.com" className="opacity-80 hover:opacity-100">
                info@emaraldwildwest.com
              </a>
            </li>

            <li className="flex gap-3">
              <Globe size={16} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
              <a
                href="https://www.emaraldwildwest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100"
              >
                www.emaraldwildwest.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        className="border-t"
        style={{
          borderColor: "color-mix(in oklab, var(--cream) 12%, transparent)",
        }}
      >
        <div className="container-x py-6 flex flex-col md:flex-row justify-between gap-3 text-xs opacity-60">
          <span>© {new Date().getFullYear()} emarald Wild West Resorts. All rights reserved.</span>
          <span>Crafted for those who chase wilderness.</span>
        </div>
      </div>
    </footer>
  );
}
