import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Technology", href: "#technology" },
  { label: "Results", href: "#results" },
  { label: "Integrations", href: "#integrations" },
  { label: "Insights", href: "#insights" },
  { label: "Compliance", href: "#compliance" },
];

const CorporateNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-surface-dark/95 backdrop-blur-md border-b border-platinum/10"
          : "bg-transparent"
      }`}
    >
      <div className="container-narrow flex items-center justify-between h-20">
        <a href="#" className="font-display text-sm tracking-[0.3em] uppercase text-platinum">
          Apex<span className="text-gold-accent">Lead</span>
        </a>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-display tracking-[0.15em] uppercase text-platinum/70 hover:text-gold-accent transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a href="#audit" className="btn-primary-corporate text-[10px] py-3 px-6">
            Request Audit
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-platinum"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-surface-dark/98 backdrop-blur-lg border-t border-platinum/10"
          >
            <div className="container-narrow py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-xs font-display tracking-[0.15em] uppercase text-platinum/70 hover:text-gold-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a href="#audit" className="btn-primary-corporate text-[10px] py-3 px-6 text-center">
                Request Audit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default CorporateNavbar;
