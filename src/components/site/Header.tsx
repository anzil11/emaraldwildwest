import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !isHome;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        background: solid ? "color-mix(in oklab, var(--cream) 92%, transparent)" : "transparent",
        backdropFilter: solid ? "blur(14px)" : "none",
        borderBottom: solid
          ? "1px solid color-mix(in oklab, var(--forest-deep) 8%, transparent)"
          : "1px solid transparent",
      }}
    >
      <div className="container-x flex items-center justify-between py-4">
        <Link to="/" aria-label="Home">
          <Logo light={!solid} />
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="link-underline text-[0.78rem] tracking-[0.22em] uppercase font-medium transition-colors"
                style={{
                  color: solid ? "var(--forest-deep)" : "var(--cream)",
                  opacity: active ? 1 : 0.82,
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link to="/contact" className="btn-primary">
            Reserve Stay
          </Link>
        </div>

        <button
          className="lg:hidden grid h-11 w-11 place-items-center rounded-full"
          style={{
            background: solid
              ? "color-mix(in oklab, var(--forest-deep) 8%, transparent)"
              : "color-mix(in oklab, var(--cream) 18%, transparent)",
            color: solid ? "var(--forest-deep)" : "var(--cream)",
          }}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:hidden overflow-hidden"
            style={{
              background: "var(--cream)",
              borderTop: "1px solid color-mix(in oklab, var(--forest-deep) 8%, transparent)",
            }}
          >
            <div className="container-x py-6 flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-3 text-lg font-display"
                  style={{ color: "var(--forest-deep)" }}
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/contact" className="btn-primary mt-4 self-start">
                Reserve Stay
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
