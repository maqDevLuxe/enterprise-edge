import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden section-dark">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Data visualization" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-dark/60 via-surface-dark/30 to-surface-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/80 to-transparent" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(220 20% 95% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(220 20% 95% / 0.3) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      <div className="container-narrow relative z-10 pt-32 pb-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="heading-section flex items-center gap-3">
              <TrendingUp size={14} className="text-gold-accent" />
              Enterprise Lead Generation
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="heading-xl text-platinum mb-8"
          >
            We Build Your
            <br />
            <span className="text-gold-accent">Revenue Pipeline</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="divider-gold mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="body-lg text-platinum/70 max-w-2xl mb-12"
          >
            AI-powered B2B lead generation that delivers qualified enterprise appointments
            directly to your sales team. No fluff. Just pipeline.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#audit" className="btn-primary-corporate">
              Request Free Audit <ArrowRight size={14} />
            </a>
            <a href="#results" className="btn-outline-corporate">
              View Results
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-20 grid grid-cols-3 gap-8 max-w-lg"
          >
            {[
              { value: "500+", label: "Enterprise Clients" },
              { value: "94%", label: "Conversion Lift" },
              { value: "$2.1B", label: "Revenue Generated" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl md:text-3xl text-gold-accent font-bold">{stat.value}</p>
                <p className="text-xs text-platinum/50 mt-1 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
