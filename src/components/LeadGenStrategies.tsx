import { motion } from "framer-motion";
import { Target, Users, LineChart, Zap } from "lucide-react";

const strategies = [
  {
    icon: Target,
    title: "Account-Based Marketing",
    description: "Precision-targeted campaigns that reach C-suite decision-makers at your ideal enterprise accounts.",
  },
  {
    icon: Users,
    title: "Multi-Channel Outreach",
    description: "Orchestrated sequences across LinkedIn, email, phone, and direct mail for maximum engagement.",
  },
  {
    icon: LineChart,
    title: "Intent Data Signals",
    description: "Real-time buyer intent signals identify prospects actively researching solutions in your category.",
  },
  {
    icon: Zap,
    title: "Sales Acceleration",
    description: "AI-driven lead scoring and routing ensures your closers only speak with qualified opportunities.",
  },
];

const LeadGenStrategies = () => {
  return (
    <section id="services" className="section-dark py-24">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="heading-section">Our Methodology</p>
          <h2 className="heading-lg text-platinum">
            Lead Generation <span className="text-gold-accent">Strategies</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {strategies.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="card-corporate group"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 border border-gold-accent/30 flex items-center justify-center group-hover:bg-gold-accent/10 transition-colors duration-500">
                  <item.icon size={20} className="text-gold-accent" />
                </div>
                <div>
                  <h3 className="font-display text-sm tracking-wider uppercase text-platinum mb-3">{item.title}</h3>
                  <p className="text-platinum/60 font-light leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadGenStrategies;
