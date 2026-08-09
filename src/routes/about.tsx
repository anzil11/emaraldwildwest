import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import hero from "@/assets/hero-5.jpg";
import gVilla from "@/assets/emarald/IMG_9052.JPG.jpeg";
import gRoom from "@/assets/emarald/IMG_9204.JPG.jpeg";
import { Leaf, Heart, Compass, ShieldCheck, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Emarald Wild West Resorts" },
      {
        name: "description",
        content:
          "The story behind Emarald Wild West Resorts — a family-run jungle retreat at the edge of Muthanga Wildlife Sanctuary, Wayanad.",
      },
      { property: "og:title", content: "About — Emarald Wild West Resorts" },
      {
        property: "og:description",
        content: "A family-run jungle retreat at the edge of Muthanga Wildlife Sanctuary, Wayanad.",
      },
    ],
  }),
  component: About,
});

const VALUES = [
  {
    Icon: Leaf,
    title: "Rooted in Nature",
    desc: "Every space is designed to disappear into the forest — never dominate it.",
  },
  {
    Icon: Heart,
    title: "Genuine Hospitality",
    desc: "Warm, unhurried service inspired by the rhythms of Wayanad.",
  },
  {
    Icon: Compass,
    title: "Curated Adventures",
    desc: "From boating to bird-watching, every activity is thoughtfully guided.",
  },
  {
    Icon: ShieldCheck,
    title: "Quiet Luxury",
    desc: "Modern comforts, refined finishes, and never a moment out of place.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Where the wild meets the well-crafted."
        subtitle="A family jungle retreat built on decades of love for the forests of Wayanad."
        image={hero}
      />

      <section className="py-24 md:py-36" style={{ background: "var(--cream)" }}>
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.1fr] items-center">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <img
                src={gVilla}
                alt="Villa"
                width={1600}
                height={1200}
                loading="lazy"
                className="w-full h-72 object-cover rounded-sm"
              />
              <img
                src={gRoom}
                alt="Room"
                width={1600}
                height={1200}
                loading="lazy"
                className="w-full h-72 object-cover rounded-sm mt-10"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="eyebrow">A unique jungle retreat</div>
            <h2
              className="mt-5 font-display text-4xl md:text-5xl font-light text-balance"
              style={{ color: "var(--forest-deep)" }}
            >
              Born from a love of Muthanga's ancient forests.
            </h2>
            <div
              className="mt-6 space-y-5 text-lg leading-relaxed"
              style={{ color: "color-mix(in oklab, var(--forest-deep) 78%, transparent)" }}
            >
              <p>
                Emarald Wild West Resorts began as a quiet promise — to build a home that lets
                guests live within the sanctuary, not simply visit it. Perched at Kalankandy, at the
                edge of Muthanga Wildlife Sanctuary, our estate spans forty acres of untouched
                wilderness.
              </p>
              <p>
                We designed our cottages and villas to frame the forest through every window. From
                the swimming pool suspended in the canopy, to boating on the reflective lake, every
                moment invites you to breathe deeper and move slower.
              </p>
            </div>
            <Link to="/contact" className="btn-primary mt-10">
              Plan a Visit <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-36" style={{ background: "var(--background)" }}>
        <div className="container-x">
          <Reveal>
            <div className="eyebrow">What We Stand For</div>
            <h2
              className="mt-5 font-display text-4xl md:text-5xl font-light max-w-2xl text-balance"
              style={{ color: "var(--forest-deep)" }}
            >
              Four values that shape every stay.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div
                  className="h-full p-8 rounded-sm border transition-all hover:-translate-y-1"
                  style={{
                    borderColor: "color-mix(in oklab, var(--forest-deep) 12%, transparent)",
                    background: "var(--cream)",
                  }}
                >
                  <v.Icon size={26} style={{ color: "var(--ember)" }} strokeWidth={1.6} />
                  <h3
                    className="mt-6 font-display text-2xl"
                    style={{ color: "var(--forest-deep)" }}
                  >
                    {v.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "color-mix(in oklab, var(--forest-deep) 65%, transparent)" }}
                  >
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-24"
        style={{ background: "var(--forest-deep)", color: "var(--cream)" }}
      >
        <div className="container-x max-w-4xl text-center">
          <Reveal>
            <div className="eyebrow" style={{ color: "var(--gold)" }}>
              Our Promise
            </div>
            <blockquote className="mt-6 font-display text-3xl md:text-5xl font-light leading-tight text-balance">
              "You don't visit the jungle. You become part of it."
            </blockquote>
            <p className="mt-8 text-sm tracking-[0.3em] uppercase opacity-70">
              — The Wild West Family
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
