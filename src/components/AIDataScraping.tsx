import { motion } from "framer-motion";
import { Database, Brain, Cpu, Globe } from "lucide-react";

const techFeatures = [
  { icon: Brain, title: "AI-Powered Enrichment", desc: "Machine learning models enrich contact data with 40+ firmographic and technographic attributes." },
  { icon: Database, title: "Data Lake Processing", desc: "Proprietary data lake processes 50M+ records monthly to surface high-propensity leads." },
  { icon: Cpu, title: "Real-Time Scoring", desc: "Dynamic lead scoring algorithms update in real-time based on engagement and intent signals." },
  { icon: Globe, title: "Global Compliance Engine", desc: "Automated compliance checks against GDPR, CCPA, and CAN-SPAM across all data operations." },
];

const AIDataScraping = () => {
  return (
    <section id="technology" className="section-navy py-24 relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(circle, hsl(220 20% 95%) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }} />

      <div className="container-narrow relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="heading-section">Proprietary Technology</p>
          <h2 className="heading-lg text-platinum">
            AI Data <span className="text-gold-accent">Intelligence</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {techFeatures.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="card-corporate group relative"
            >
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <item.icon size={28} className="text-gold-accent mb-4" />
              <h3 className="font-display text-sm tracking-wider uppercase text-platinum mb-3">{item.title}</h3>
              <p className="text-platinum/60 font-light leading-relaxed text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Data viz decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-16 flex justify-center gap-1"
        >
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="w-1 bg-gold-accent/20 rounded-full"
              style={{ height: `${20 + Math.sin(i * 0.4) * 30 + Math.random() * 15}px` }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AIDataScraping;
