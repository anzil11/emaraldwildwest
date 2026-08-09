import { motion } from "framer-motion";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative h-[65vh] min-h-[460px] w-full overflow-hidden">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: [0.2, 0.8, 0.2, 1] }}
        className="absolute inset-0"
      >
        <img src={image} alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--forest-deep) 55%, transparent) 0%, color-mix(in oklab, var(--forest-deep) 70%, transparent) 100%)",
        }}
      />
      <div className="container-x relative h-full flex flex-col justify-end pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-3xl"
        >
          <div className="eyebrow" style={{ color: "var(--gold)" }}>
            {eyebrow}
          </div>
          <h1
            className="mt-5 font-display text-5xl md:text-7xl font-light text-balance"
            style={{ color: "var(--cream)" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="mt-5 max-w-xl text-base md:text-lg opacity-80"
              style={{ color: "var(--cream)" }}
            >
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
