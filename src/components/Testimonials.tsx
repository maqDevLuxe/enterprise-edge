import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Apex Lead Group transformed our pipeline. We went from inconsistent deal flow to a predictable revenue engine in under 6 months.",
    name: "Sarah Mitchell",
    title: "VP of Sales, TechScale Inc.",
  },
  {
    quote: "The quality of appointments is unmatched. Every meeting is with a genuine decision-maker who's already been educated on our solution.",
    name: "David Chen",
    title: "SVP Revenue, CloudMatrix",
  },
  {
    quote: "Their AI-driven approach to prospecting is years ahead of anything we've seen. ROI was clear within the first 90 days.",
    name: "James Worthington",
    title: "VP Sales Operations, NexGen Systems",
  },
];

const Testimonials = () => {
  return (
    <section className="section-dark py-24">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="heading-section">Client Testimonials</p>
          <h2 className="heading-lg text-platinum">
            What Sales Leaders <span className="text-gold-accent">Say</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="card-corporate relative"
            >
              <Quote size={24} className="text-gold-accent/20 mb-4" />
              <p className="text-platinum/70 font-light leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="divider-gold mb-4" />
              <p className="font-display text-xs tracking-wider uppercase text-platinum">{t.name}</p>
              <p className="text-[10px] text-platinum/40 mt-1">{t.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
