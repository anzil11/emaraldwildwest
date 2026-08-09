import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  ArrowRight,
  Waves,
  Bike,
  Sailboat,
  Coffee,
  Utensils,
  Trees,
  Sparkles,
} from "lucide-react";
import hero1 from "@/assets/wild West images/PHOTO-2026-07-10-14-06-30.jpg";
import hero2 from "@/assets/wild West images/ChatGPT Image Jul 13, 2026 at 11_41_36 AM 2.PNG";
import hero4 from "@/assets/wild West images/PHOTO-2026-07-10-14-06-41.jpg";
import hero3 from "@/assets/emarald/IMG_9208.PNG";
import hero5 from "@/assets/wild West images/PHOTO-2026-07-10-14-06-35.jpg";
// import hero6 from "@/assets/emarald/IMG_9210.PNG";
// import hero from "@/assets/emarald/IMG_9210.PNG";


import gRoom from "@/assets/emarald/IMG_9204.JPG.jpeg";
import gPond from "@/assets/emarald/IMG_8676.PNG";
import gVilla from "@/assets/wild West images/PHOTO-2026-07-10-14-06-41.jpg";
import gBoat from "@/assets/emarald/IMG_9046.JPG.jpeg";
import { Reveal } from "@/components/site/Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Emarald Wild West Resorts — Escape into the Heart of Nature" },
      {
        name: "description",
        content:
          "A unique jungle retreat in Wayanad. Wooden cottages, infinity pool, forest trails and remarkable wildlife at Muthanga Wildlife Sanctuary.",
      },
      { property: "og:title", content: "Emarald Wild West Resorts — Jungle Retreat in Wayanad" },
      {
        property: "og:description",
        content:
          "Wake up inside nature. Discover our luxury jungle sanctuary in Muthanga, Wayanad.",
      },
    ],
  }),
  component: Home,
});

const SLIDES = [
  {
    image: hero1,
    eyebrow: "The Retreat",
    title: "Escape Into the Heart of Nature",
    sub: "A unique jungle retreat, deep inside Wayanad.",
  },
  {
    image: hero2,
    eyebrow: "Wildlife",
    title: "Wake Up Inside Nature",
    sub: "Where free-roaming wildlife becomes part of your morning.",
  },
    // {
    //   image: hero3,
    //   eyebrow: "Amenities",
    //   title: "Relax. Refresh. Reconnect.",
    //   sub: "Infinity pool suspended over the canopy.",
    // },
  {
    image: hero4,
    eyebrow: "The Stay",
    title: "Absolute Comfort in the Wild",
    sub: "Thoughtfully designed cottages framed by forest.",
  },
  {
    image: hero5,
    eyebrow: "Wayanad",
    title: "Muthanga Wildlife Sanctuary",
    sub: "Mountain air, mist and endless emarald.",
  },
  //   {
  //   image: hero6,
  //   eyebrow: "Amenities",
  //   title: "Relax. Refresh. Reconnect.",
  //   sub: "Infinity pool suspended over the canopy.",
  // },
];

function Home() {
  return (
    <>
      <HeroSlider />
      <IntroSection />
      <ExperienceStrip />
      <StaySection />
      <AmenitiesSection />
      <CtaSection />
    </>
  );
}

function HeroSlider() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const len = SLIDES.length;

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setI((v) => (v + 1) % len);
    }, 5500);
    return () => clearInterval(t);
  }, [len]);

  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + len) % len);
  };
  const s = SLIDES[i];

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AnimatePresence initial={false} custom={dir} mode="sync">
        <motion.div
          key={i}
          custom={dir}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.3, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute inset-0"
        >
          <img src={s.image} alt="" className="h-full w-full object-cover animate-ken" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in oklab, var(--forest-deep) 30%, transparent) 0%, color-mix(in oklab, var(--forest-deep) 75%, transparent) 100%)",
            }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="container-x relative h-full flex flex-col justify-end pb-20 md:pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-3xl"
          >
            <div className="eyebrow" style={{ color: "var(--gold)" }}>
              {s.eyebrow}
            </div>
            <h1
              className="mt-5 font-display text-5xl md:text-8xl font-light leading-[1.02] text-balance"
              style={{ color: "var(--cream)" }}
            >
              {s.title}
            </h1>
            <p
              className="mt-6 max-w-xl text-lg md:text-xl opacity-85"
              style={{ color: "var(--cream)" }}
            >
              {s.sub}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="btn-primary"
                style={{ background: "var(--cream)", color: "var(--forest-deep)" }}
              >
                Reserve Your Stay <ArrowRight size={14} />
              </Link>
              <Link to="/gallery" className="btn-ghost">
                Explore Gallery
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-14 flex items-center justify-between">
          <div className="flex gap-2">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDir(idx > i ? 1 : -1);
                  setI(idx);
                }}
                className="h-1 rounded-full transition-all"
                style={{
                  width: idx === i ? 40 : 16,
                  background:
                    idx === i
                      ? "var(--cream)"
                      : "color-mix(in oklab, var(--cream) 35%, transparent)",
                }}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => go(-1)}
              className="grid h-11 w-11 place-items-center rounded-full transition-all hover:scale-110"
              style={{
                background: "color-mix(in oklab, var(--cream) 15%, transparent)",
                color: "var(--cream)",
                backdropFilter: "blur(10px)",
              }}
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              className="grid h-11 w-11 place-items-center rounded-full transition-all hover:scale-110"
              style={{
                background: "color-mix(in oklab, var(--cream) 15%, transparent)",
                color: "var(--cream)",
                backdropFilter: "blur(10px)",
              }}
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        className="absolute top-6 right-6 md:top-8 md:right-8 hidden md:flex items-center gap-2 px-4 py-2 rounded-full"
        style={{
          background: "color-mix(in oklab, var(--cream) 12%, transparent)",
          backdropFilter: "blur(10px)",
          color: "var(--cream)",
        }}
      >
        <MapPin size={14} style={{ color: "var(--gold)" }} />
        <span className="text-xs tracking-widest uppercase">Muthanga · Wayanad</span>
      </div>
    </section>
  );
}

function IntroSection() {
  const numberRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!numberRef.current) return;
    const nums = numberRef.current.querySelectorAll("[data-num]");
    nums.forEach((el) => {
      const target = Number(el.getAttribute("data-num"));
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target,
        duration: 2.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => {
          (el as HTMLElement).textContent = Math.round(obj.v).toString();
        },
      });
    });
  }, []);

  return (
    <section
      className="py-24 md:py-36 relative overflow-hidden"
      style={{ background: "var(--cream)" }}
    >
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-24 items-center">
        <Reveal>
          <div className="eyebrow">Into the Wild</div>
          <h2
            className="mt-5 font-display text-4xl md:text-6xl font-light text-balance"
            style={{ color: "var(--forest-deep)" }}
          >
            A sanctuary where every sunrise brings{" "}
            <em className="not-italic" style={{ color: "var(--ember)" }}>
              new adventures.
            </em>
          </h2>
          <p
            className="mt-6 text-lg leading-relaxed"
            style={{ color: "color-mix(in oklab, var(--forest-deep) 75%, transparent)" }}
          >
            Discover a sanctuary where untouched forests, fresh mountain air and remarkable wildlife
            create unforgettable experiences. Every evening offers peaceful moments — surrounded by
            nature.
          </p>
          <div className="mt-10 flex items-center gap-5">
            <Link to="/about" className="btn-primary">
              Our Story <ArrowRight size={14} />
            </Link>
            <Link
              to="/gallery"
              className="link-underline text-sm tracking-[0.22em] uppercase font-medium"
              style={{ color: "var(--forest-deep)" }}
            >
              View Gallery
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative">
            <div
              className="relative overflow-hidden rounded-sm"
              style={{ boxShadow: "var(--shadow-elegant)" }}
            >
              <img
                src={gVilla}
                alt="Wild West villa surrounded by palms"
                width={1600}
                height={1200}
                loading="lazy"
                className="w-full h-[520px] object-cover"
              />
            </div>
            <div
              className="absolute -bottom-8 -left-6 md:-left-12 w-52 md:w-64 rounded-sm p-6 animate-float"
              style={{ background: "var(--forest-deep)", color: "var(--cream)" }}
            >
              <div className="eyebrow" style={{ color: "var(--gold)" }}>
                Est. 2019
              </div>
              <p className="mt-3 font-display text-xl leading-snug">
                Handcrafted comfort at the edge of Muthanga.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={numberRef}
        className="container-x mt-28 grid grid-cols-2 md:grid-cols-4 gap-8 border-t pt-12"
        style={{ borderColor: "color-mix(in oklab, var(--forest-deep) 12%, transparent)" }}
      >
        {[
          { n: 24, l: "Cottages & Suites" },
          { n: 6, l: "Signature Amenities" },
          { n: 40, l: "Acres of Wilderness" },
          { n: 100, l: "% Immersion" },
        ].map((k) => (
          <div key={k.l}>
            <div
              className="flex items-baseline gap-1 font-display text-5xl md:text-6xl"
              style={{ color: "var(--forest-deep)" }}
            >
              <span data-num={k.n}>0</span>
              <span style={{ color: "var(--ember)" }}>+</span>
            </div>
            <div
              className="mt-2 text-xs tracking-[0.22em] uppercase"
              style={{ color: "var(--moss)" }}
            >
              {k.l}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExperienceStrip() {
  const items = [
    "Peaceful Family Holidays",
    "Romantic Getaways",
    "Corporate Retreats",
    "Adventure Vacations",
    "Wildlife Safaris",
    "Forest Trails",
  ];
  return (
    <section
      className="py-8 overflow-hidden"
      style={{ background: "var(--forest-deep)", color: "var(--cream)" }}
    >
      <div className="flex whitespace-nowrap animate-marquee gap-16 font-display text-2xl md:text-4xl font-light">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-16">
            {t}
            <Sparkles size={20} style={{ color: "var(--gold)" }} />
          </span>
        ))}
      </div>
    </section>
  );
}

function StaySection() {
  return (
    <section className="py-24 md:py-36" style={{ background: "var(--background)" }}>
      <div className="container-x">
        <div className="max-w-3xl">
          <Reveal>
            <div className="eyebrow">The Stay</div>
            <h2
              className="mt-5 font-display text-4xl md:text-6xl font-light text-balance"
              style={{ color: "var(--forest-deep)" }}
            >
              Stay in{" "}
              <em className="not-italic" style={{ color: "var(--ember)" }}>
                absolute comfort
              </em>
              , framed by the wild.
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              img: gRoom,
              name: "Forest Cottage",
              desc: "Wood-clad cottages with panoramic canopy views.",
            },
            {
              img: gVilla,
              name: "Signature Villa",
              desc: "Glass-walled retreats with private forest decks.",
            },
            { img: gPond, name: "Lakeside Suite", desc: "Wake to swans on a mirror-calm pond." },
          ].map((r, idx) => (
            <Reveal key={r.name} delay={idx * 0.1}>
              <article className="group relative overflow-hidden rounded-sm">
                <div className="relative h-[440px] overflow-hidden">
                  <img
                    src={r.img}
                    alt={r.name}
                    width={1600}
                    height={1200}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 40%, color-mix(in oklab, var(--forest-deep) 85%, transparent) 100%)",
                    }}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6" style={{ color: "var(--cream)" }}>
                  <h3 className="font-display text-2xl">{r.name}</h3>
                  <p className="mt-2 text-sm opacity-85">{r.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const AMENITIES = [
  { Icon: Waves, name: "Swimming Pool", desc: "Refresh yourself deep within the jungle canopy." },
  { Icon: Bike, name: "Forest Tracks", desc: "Dedicated walking and cycling pathways." },
  { Icon: Sailboat, name: "Boating & Fishing", desc: "Calm, immersive water-based activities." },
  { Icon: Trees, name: "Football Playground", desc: "Active sports surrounded by nature." },
  { Icon: Coffee, name: "Cozy Coffee Shop", desc: "Local blends amidst the sounds of the woods." },
  {
    Icon: Utensils,
    name: "Multi-Cuisine Restaurant",
    desc: "Local delicacies and international favorites.",
  },
];

function AmenitiesSection() {
  return (
    <section
      className="py-24 md:py-36 relative overflow-hidden"
      style={{ background: "var(--cream)" }}
    >
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr] items-start">
        <Reveal>
          <div className="eyebrow">Amenities</div>
          <h2
            className="mt-5 font-display text-4xl md:text-6xl font-light text-balance"
            style={{ color: "var(--forest-deep)" }}
          >
            Relax, refresh, reconnect.
          </h2>
          <p
            className="mt-6 text-lg leading-relaxed max-w-md"
            style={{ color: "color-mix(in oklab, var(--forest-deep) 75%, transparent)" }}
          >
            Every experience is designed around one idea — bringing you deeper into the wild.
          </p>
          <div className="mt-10 relative overflow-hidden rounded-sm">
            <img
              src={gBoat}
              alt="Boating on jungle lake"
              width={1600}
              height={1200}
              loading="lazy"
              className="w-full h-72 object-cover"
            />
          </div>
        </Reveal>

        <div
          className="grid sm:grid-cols-2 gap-px"
          style={{ background: "color-mix(in oklab, var(--forest-deep) 10%, transparent)" }}
        >
          {AMENITIES.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.05}>
              <div
                className="group p-8 h-full transition-colors duration-500 hover:bg-[var(--forest-deep)]"
                style={{ background: "var(--cream)" }}
              >
                <a.Icon
                  size={30}
                  className="transition-colors group-hover:text-[var(--gold)]"
                  style={{ color: "var(--moss)" }}
                  strokeWidth={1.5}
                />
                <h3
                  className="mt-6 font-display text-2xl transition-colors group-hover:text-[var(--cream)]"
                  style={{ color: "var(--forest-deep)" }}
                >
                  {a.name}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed transition-colors group-hover:text-[color-mix(in_oklab,var(--cream)_80%,transparent)]"
                  style={{ color: "color-mix(in oklab, var(--forest-deep) 65%, transparent)" }}
                >
                  {a.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
      <img src={hero2} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--forest-deep) 40%, transparent) 0%, color-mix(in oklab, var(--forest-deep) 80%, transparent) 100%)",
        }}
      />
      <div className="container-x relative h-full flex flex-col justify-center items-center text-center">
        <Reveal>
          <div className="eyebrow" style={{ color: "var(--gold)" }}>
            Ready?
          </div>
          <h2
            className="mt-5 font-display text-4xl md:text-7xl font-light max-w-3xl text-balance"
            style={{ color: "var(--cream)" }}
          >
            Experience wildlife at its best.
          </h2>
          <p className="mt-6 text-lg opacity-85 max-w-xl mx-auto" style={{ color: "var(--cream)" }}>
            Get in touch with us today and plan your escape into the emarald wilderness of Wayanad.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="btn-primary"
              style={{ background: "var(--cream)", color: "var(--forest-deep)" }}
            >
              Book Your Stay <ArrowRight size={14} />
            </Link>
            <a href="tel:+918714623662" className="btn-ghost">
              Call +91 87146 23662
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
