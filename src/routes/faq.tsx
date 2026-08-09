import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import hero from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Emarald Wild West Resorts" },
      {
        name: "description",
        content:
          "Answers to common questions about stays, amenities, wildlife safaris, and booking at Emarald Wild West Resorts, Wayanad.",
      },
      { property: "og:title", content: "FAQ — Emarald Wild West Resorts" },
      {
        property: "og:description",
        content: "Everything you need to know before your jungle retreat in Wayanad.",
      },
      {
        property: "og:image",
        content: "/Emarald Logo-02.png",
      },
      {
        name: "robots",
        content: "index, follow",
      },
      {
        property: "og:url",
        content: "https://www.emaraldwildwest.com/faq",
      },
    ],
  }),
  component: Faq,
});

const FAQS = [
  {
    q: "Where exactly is the resort located?",
    a: "We are at Kalankandy, on the edge of the Muthanga Wildlife Sanctuary in Wayanad, Kerala. The nearest airport is Kannur International (approx. 3 hours), and Kozhikode is around 3.5 hours by road.",
  },
  {
    q: "What accommodation options do you offer?",
    a: "We offer wood-clad Forest Cottages, glass-walled Signature Villas, and Lakeside Suites. All rooms are air-conditioned with premium linens, forest views, and modern bathrooms.",
  },
  {
    q: "What are the check-in and check-out times?",
    a: "Check-in is from 2:00 PM and check-out is at 11:00 AM. Early check-in and late check-out can be arranged on request, subject to availability.",
  },
  {
    q: "Are wildlife safaris organized by the resort?",
    a: "Yes. Our concierge team can arrange jeep safaris in Muthanga Wildlife Sanctuary, guided forest walks, and bird-watching tours with local experts.",
  },
  {
    q: "What amenities are included in the stay?",
    a: "All stays include access to the swimming pool, forest tracks, boating on the lake, football playground, coffee shop, and multi-cuisine restaurant.",
  },
  {
    q: "Is the resort suitable for families with children?",
    a: "Absolutely. We host many families and offer child-friendly rooms, safe activity zones, boating experiences, and a football playground designed for all ages.",
  },
  {
    q: "Do you host corporate retreats or weddings?",
    a: "Yes — our estate is well suited to intimate weddings, honeymoons, and corporate off-sites. Please contact us for tailored packages.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Free cancellation up to 7 days before your check-in date. Cancellations within 7 days are subject to a one-night charge. Contact our team for exact terms.",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Everything you need to know."
        subtitle="From getting here to what to pack — answers to make your stay effortless."
        image={hero}
      />

      <section className="py-24 md:py-32" style={{ background: "var(--cream)" }}>
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <div className="eyebrow">Common Questions</div>
            <h2
              className="mt-5 font-display text-4xl md:text-5xl font-light text-balance"
              style={{ color: "var(--forest-deep)" }}
            >
              Anything else on your mind?
            </h2>
            <p
              className="mt-6 text-lg"
              style={{ color: "color-mix(in oklab, var(--forest-deep) 70%, transparent)" }}
            >
              Our team is always a call away — reach us on WhatsApp or email and we'll get back
              within a few hours.
            </p>
            <Link to="/contact" className="btn-primary mt-8">
              Talk to Us
            </Link>
          </Reveal>

          <div
            className="divide-y"
            style={{ borderColor: "color-mix(in oklab, var(--forest-deep) 15%, transparent)" }}
          >
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 0.04}>
                  <div
                    className="border-t"
                    style={{
                      borderColor: "color-mix(in oklab, var(--forest-deep) 15%, transparent)",
                    }}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left"
                    >
                      <span
                        className="font-display text-xl md:text-2xl"
                        style={{ color: "var(--forest-deep)" }}
                      >
                        {f.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full"
                        style={{
                          background: isOpen
                            ? "var(--ember)"
                            : "color-mix(in oklab, var(--forest-deep) 8%, transparent)",
                          color: isOpen ? "var(--cream)" : "var(--forest-deep)",
                        }}
                      >
                        <Plus size={16} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <p
                            className="pb-6 pr-14 text-base leading-relaxed"
                            style={{
                              color: "color-mix(in oklab, var(--forest-deep) 72%, transparent)",
                            }}
                          >
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
