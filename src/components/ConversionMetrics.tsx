import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const metrics = [
  { value: 94, suffix: "%", label: "Email Open Rate Increase", detail: "vs. industry average" },
  { value: 340, suffix: "%", label: "MQL to SQL Conversion", detail: "pipeline acceleration" },
  { value: 67, suffix: "%", label: "Cost Per Lead Reduction", detail: "year over year" },
  { value: 12, suffix: "x", label: "ROI on Campaigns", detail: "average across clients" },
];

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);
  const ref = useRef<number>(0);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) ref.current = requestAnimationFrame(animate);
    };
    ref.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(ref.current);
  }, [target, duration, start]);

  return count;
}

const MetricCard = ({ value, suffix, label, detail, delay }: { value: number; suffix: string; label: string; detail: string; delay: number }) => {
  const [inView, setInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const count = useCountUp(value, 2000, inView);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.3 });
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="text-center"
    >
      <p className="font-display text-4xl md:text-5xl font-bold text-gold-accent">
        {count}{suffix}
      </p>
      <p className="font-display text-xs tracking-[0.15em] uppercase text-platinum mt-3">{label}</p>
      <p className="text-xs text-platinum/40 mt-1">{detail}</p>
    </motion.div>
  );
};

const ConversionMetrics = () => {
  return (
    <section id="results" className="section-dark py-24">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="heading-section">Proven Results</p>
          <h2 className="heading-lg text-platinum">
            Conversion Rate <span className="text-gold-accent">Metrics</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {metrics.map((m, i) => (
            <MetricCard key={m.label} {...m} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConversionMetrics;
