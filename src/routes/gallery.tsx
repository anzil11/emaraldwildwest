// import { createFileRoute } from "@tanstack/react-router";
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { X } from "lucide-react";
// import { PageHero } from "@/components/site/PageHero";
// import { Reveal } from "@/components/site/Reveal";
// import hero from "@/assets/hero-3.jpg";

// // import g1 from "@/assets/hero-1.jpg";
// // import g2 from "@/assets/hero-2.jpg";
// // import g3 from "@/assets/hero-4.jpg";
// // import g4 from "@/assets/g-hornbill.jpg";
// // import g5 from "@/assets/g-pond.jpg";
// // import g6 from "@/assets/g-boat.jpg";
// // import g7 from "@/assets/g-cycle.jpg";
// // import g8 from "@/assets/g-villa.jpg";
// // import g9 from "@/assets/g-room.jpg";
// // import g10 from "@/assets/g-sign.jpg";
// // import g11 from "@/assets/hero-5.jpg";
// // import g12 from "@/assets/hero-3.jpg";

// import g1 from "@/assets/emarald/IMG_8590.JPG.jpeg";
// import g2 from "@/assets/emarald/IMG_8596.PNG";
// import g3 from "@/assets/emarald/IMG_8676.PNG";
// import g4 from "@/assets/emarald/IMG_9045.JPG.jpeg";
// import g5 from "@/assets/emarald/IMG_9046.JPG.jpeg";
// import g6 from "@/assets/emarald/IMG_9052.JPG.jpeg";
// import g7 from "@/assets/emarald/IMG_9204.JPG.jpeg";
// import g8 from "@/assets/emarald/IMG_9381.PNG";
// // import g9 from "@/assets/emarald/IMG_8590.JPG.jpeg";
// // import g10 from "@/assets/emarald/IMG_8590.JPG.jpeg";
// // import g11 from "@/assets/emarald/IMG_8590.JPG.jpeg";
// // import g12 from "@/assets/emarald/IMG_8590.JPG.jpeg";

// export const Route = createFileRoute("/gallery")({
//   head: () => ({
//     meta: [
//       { title: "Gallery — Emarald Wild West Resorts" },
//       {
//         name: "description",
//         content:
//           "Explore our jungle cottages, wildlife, forest tracks, boating, pool and dining moments at Emarald Wild West Resorts, Wayanad.",
//       },
//       { property: "og:title", content: "Gallery — Emarald Wild West Resorts" },
//       {
//         property: "og:description",
//         content: "A visual journey through our jungle retreat in Wayanad.",
//       },
//     ],
//   }),
//   component: Gallery,
// });

// const IMAGES = [
//   { src: g1, label: "Cottages at dusk", tag: "Stay" },
//   { src: g4, label: "Great Indian hornbill", tag: "Wildlife" },
//   { src: g8, label: "Signature villa", tag: "Stay" },
//   { src: g2, label: "Chital in the sanctuary", tag: "Wildlife" },
//   // { src: g12, label: "Infinity pool at sunset", tag: "Amenities" },
//   // { src: g9, label: "Forest-view suite", tag: "Rooms" },
//   { src: g6, label: "Boating on the lake", tag: "Experiences" },
//   { src: g5, label: "Swans on the pond", tag: "Wildlife" },
//   { src: g7, label: "Forest track cycling", tag: "Experiences" },
//   { src: g3, label: "Interior comfort", tag: "Rooms" },
//   // { src: g10, label: "Wild West sign", tag: "Details" },
//   // { src: g11, label: "Wayanad mist", tag: "Landscape" },
// ];

// const TAGS = [
//   "All",
//   // "Stay",
//   // "Rooms",
//   // "Wildlife",
//   // "Amenities",
//   // "Experiences",
//   // "Landscape",
//   // "Details",
// ];

// function Gallery() {
//   const [filter, setFilter] = useState("All");
//   const [lightbox, setLightbox] = useState<string | null>(null);
//   const items = filter === "All" ? IMAGES : IMAGES.filter((i) => i.tag === filter);

//   return (
//     <>
//       <PageHero
//         eyebrow="Gallery"
//         title="A visual journey into the wild."
//         subtitle="Cottages, wildlife, water and forest — captured through the seasons."
//         image={hero}
//       />

//       <section className="py-20 md:py-28" style={{ background: "var(--cream)" }}>
//         <div className="container-x">
//           <div className="flex flex-wrap gap-2 justify-center">
//             {TAGS.map((t) => (
//               <button
//                 key={t}
//                 onClick={() => setFilter(t)}
//                 className="px-5 py-2 rounded-full text-xs tracking-[0.22em] uppercase font-medium transition-all"
//                 style={{
//                   background: filter === t ? "var(--forest-deep)" : "transparent",
//                   color: filter === t ? "var(--cream)" : "var(--forest-deep)",
//                   border: `1px solid ${filter === t ? "var(--forest-deep)" : "color-mix(in oklab, var(--forest-deep) 20%, transparent)"}`,
//                 }}
//               >
//                 {t}
//               </button>
//             ))}
//           </div>

//           <motion.div
//             layout
//             className="mt-14 grid gap-4 md:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[220px] md:auto-rows-[260px]"
//           >
//             <AnimatePresence>
//               {items.map((img) => {
//                 const originalIndex = IMAGES.indexOf(img);
//                 const span =
//                   originalIndex % 5 === 0
//                     ? "row-span-2"
//                     : originalIndex % 7 === 3
//                       ? "col-span-2"
//                       : "";
//                 return (
//                   <motion.button
//                     key={img.src}
//                     layout
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.9 }}
//                     transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
//                     onClick={() => setLightbox(img.src)}
//                     className={`group relative overflow-hidden rounded-sm ${span}`}
//                   >
//                     <img
//                       src={img.src}
//                       alt={img.label}
//                       loading="lazy"
//                       className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
//                     />
//                     <div
//                       className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
//                       style={{
//                         background:
//                           "linear-gradient(180deg, transparent 40%, color-mix(in oklab, var(--forest-deep) 85%, transparent) 100%)",
//                       }}
//                     />
//                     <div
//                       className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 text-left"
//                       style={{ color: "var(--cream)" }}
//                     >
//                       <div
//                         className="text-[0.6rem] tracking-[0.3em] uppercase"
//                         style={{ color: "var(--gold)" }}
//                       >
//                         {img.tag}
//                       </div>
//                       <div className="mt-1 font-display text-lg">{img.label}</div>
//                     </div>
//                   </motion.button>
//                 );
//               })}
//             </AnimatePresence>
//           </motion.div>
//         </div>
//       </section>

//       <AnimatePresence>
//         {lightbox && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setLightbox(null)}
//             className="fixed inset-0 z-[100] grid place-items-center p-6"
//             style={{
//               background: "color-mix(in oklab, var(--forest-deep) 92%, transparent)",
//               backdropFilter: "blur(10px)",
//             }}
//           >
//             <button
//               onClick={() => setLightbox(null)}
//               className="absolute top-6 right-6 grid h-11 w-11 place-items-center rounded-full"
//               style={{
//                 background: "color-mix(in oklab, var(--cream) 15%, transparent)",
//                 color: "var(--cream)",
//               }}
//               aria-label="Close"
//             >
//               <X size={18} />
//             </button>
//             <motion.img
//               initial={{ scale: 0.9, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.9, opacity: 0 }}
//               transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
//               src={lightbox}
//               alt=""
//               className="max-h-[85vh] max-w-full rounded-sm"
//               onClick={(e) => e.stopPropagation()}
//             />
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import hero from "@/assets/hero-3.jpg";

import g1 from "@/assets/emarald/IMG_8590.JPG.jpeg";
import g2 from "@/assets/emarald/IMG_8596.PNG";
import g3 from "@/assets/emarald/IMG_8676.PNG";
import g4 from "@/assets/emarald/IMG_9045.JPG.jpeg";
import g5 from "@/assets/emarald/IMG_9046.JPG.jpeg";
import g6 from "@/assets/emarald/IMG_9052.JPG.jpeg";
import g7 from "@/assets/emarald/IMG_9204.JPG.jpeg";
import g8 from "@/assets/emarald/IMG_9381.PNG";
import w1 from "@/assets/wild West images/08c47d0c-095c-460f-bd45-52452c7632df.jpg";
import w2 from "@/assets/wild West images/522E304F-9158-44D8-8888-9C9429B73FAE.PNG";
import w3 from "@/assets/wild West images/ChatGPT Image Jul 11, 2026 at 01_35_44 PM.png";
import w4 from "@/assets/wild West images/ChatGPT Image Jul 13, 2026 at 11_41_36 AM 2.PNG";
import w5 from "@/assets/wild West images/ChatGPT Image Jul 17, 2026 at 09_42_43 AM.png";
import w6 from "@/assets/wild West images/ChatGPT Image Jul 31, 2026 at 12_02_23 AM.png";
import w7 from "@/assets/wild West images/ChatGPT Image Jul 31, 2026 at 12_19_56 AM.png";
import w8 from "@/assets/wild West images/PHOTO-2026-06-21-23-24-04.jpg";
import w9 from "@/assets/wild West images/PHOTO-2026-07-10-14-06-29.jpg";
import w10 from "@/assets/wild West images/PHOTO-2026-07-10-14-06-30.jpg";
import w11 from "@/assets/wild West images/PHOTO-2026-07-10-14-06-31.jpg";
import w12 from "@/assets/wild West images/PHOTO-2026-07-10-14-06-32.jpg";
import w13 from "@/assets/wild West images/PHOTO-2026-07-10-14-06-35.jpg";
import w14 from "@/assets/wild West images/PHOTO-2026-07-10-14-06-39.jpg";
import w15 from "@/assets/wild West images/PHOTO-2026-07-10-14-06-41.jpg";
import w16 from "@/assets/wild West images/Wild West Football Turf.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Emarald Wild West Resorts" },
      {
        name: "description",
        content:
          "Explore our jungle cottages, wildlife, forest tracks, boating, pool and dining moments at Emarald Wild West Resorts, Wayanad.",
      },
      {
        property: "og:title",
        content: "Gallery — Emarald Wild West Resorts",
      },
      {
        property: "og:description",
        content: "A visual journey through our jungle retreat in Wayanad.",
      },
    ],
  }),
  component: Gallery,
});

const IMAGES = [
  { src: g1, label: "Cottages at dusk", tag: "Stay" },
  { src: g4, label: "Great Indian hornbill", tag: "Wildlife" },
  { src: g8, label: "Signature villa", tag: "Stay" },
  { src: g2, label: "Chital in the sanctuary", tag: "Wildlife" },
  { src: g6, label: "Boating on the lake", tag: "Experiences" },
  { src: g5, label: "Swans on the pond", tag: "Wildlife" },
  { src: g7, label: "Forest track cycling", tag: "Experiences" },
  { src: g3, label: "Interior comfort", tag: "Rooms" },
  { src: w1, label: "Aerial resort view", tag: "Experiences" },
  { src: w2, label: "Forest villa exterior", tag: "Stay" },
  { src: w3, label: "Evening cottage row", tag: "Stay" },
  { src: w4, label: "Luxury room interior", tag: "Rooms" },
  { src: w5, label: "Sunset resort path", tag: "Stay" },
  { src: w6, label: "Waterfront lodge view", tag: "Stay" },
  { src: w7, label: "Huts by the lake", tag: "Stay" },
  { src: w8, label: "Misty forest gate", tag: "Wildlife" },
  { src: w9, label: "Green resort grounds", tag: "Experiences" },
  { src: w10, label: "Bed and lighting detail", tag: "Rooms" },
  { src: w11, label: "Spacious bedroom", tag: "Rooms" },
  { src: w12, label: "Modern suite ceiling", tag: "Rooms" },
  { src: w13, label: "Resort entrance walkway", tag: "Experiences" },
  { src: w14, label: "Football turf in the woods", tag: "Experiences" },
  { src: w15, label: "Aerial cabins and field", tag: "Stay" },
  { src: w16, label: "Football turf field", tag: "Experiences" },
];

const TAGS = ["All"];

function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const items =
    filter === "All"
      ? IMAGES
      : IMAGES.filter((i) => i.tag === filter);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A visual journey into the wild."
        subtitle="Cottages, wildlife, water and forest — captured through the seasons."
        image={hero}
      />

      <section
        className="py-20 md:py-28"
        style={{ background: "var(--cream)" }}
      >
        <div className="container-x">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {TAGS.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className="rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.22em] transition-all"
                style={{
                  background:
                    filter === t
                      ? "var(--forest-deep)"
                      : "transparent",
                  color:
                    filter === t
                      ? "var(--cream)"
                      : "var(--forest-deep)",
                  border: `1px solid ${
                    filter === t
                      ? "var(--forest-deep)"
                      : "color-mix(in oklab, var(--forest-deep) 20%, transparent)"
                  }`,
                }}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-5"
          >
            <AnimatePresence>
              {items.map((img) => (
                <motion.button
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => setLightbox(img.src)}
                  className="group relative overflow-hidden rounded-lg aspect-[4/3]"
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 40%, color-mix(in oklab, var(--forest-deep) 85%, transparent) 100%)",
                    }}
                  />

                  <div
                    className="absolute inset-x-0 bottom-0 translate-y-4 p-4 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                    style={{ color: "var(--cream)" }}
                  >
                    <div
                      className="text-[0.6rem] uppercase tracking-[0.3em]"
                      style={{ color: "var(--gold)" }}
                    >
                      {img.tag}
                    </div>

                    <div className="mt-1 font-display text-lg">
                      {/* {img.label} */}
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] grid place-items-center p-6"
            style={{
              background:
                "color-mix(in oklab, var(--forest-deep) 92%, transparent)",
              backdropFilter: "blur(10px)",
            }}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full"
              style={{
                background:
                  "color-mix(in oklab, var(--cream) 15%, transparent)",
                color: "var(--cream)",
              }}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5 }}
              src={lightbox}
              alt=""
              className="max-h-[85vh] max-w-full rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}