import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const counters = [
  { value: 2.1, suffix: "B", prefix: "$", label: "Revenue Generated for Clients" },
  { value: 14, suffix: "K+", prefix: "", label: "Qualified Appointments Set" },
  { value: 500, suffix: "+", prefix: "", label: "Enterprise Accounts Served" },
  { value: 38, suffix: "", prefix: "", label: "Countries Reached" },
];

function useCountUp(target: number, duration: number, start: boolean, decimals: number = 0) {
  const [count, setCount] = useState(0);
  const ref = useRef<number>(0);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((target * eased).toFixed(decimals)));
      if (progress < 1) ref.current = requestAnimationFrame(animate);
    };
    ref.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(ref.current);
  }, [target, duration, start, decimals]);

  return count;
}

const CounterCard = ({ value, suffix, prefix, label, delay, decimals = 0 }: { value: number; suffix: string; prefix: string; label: string; delay: number; decimals?: number }) => {
  const [inView, setInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const count = useCountUp(value, 2500, inView, decimals);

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
      <p className="font-display text-5xl md:text-6xl font-bold text-gold-accent">
        {prefix}{count}{suffix}
      </p>
      <p className="text-sm text-platinum/50 mt-3 font-light">{label}</p>
    </motion.div>
  );
};

const RevenueCounters = () => {
  return (
    <section className="section-navy py-24 border-y border-platinum/5">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="heading-section">By The Numbers</p>
          <h2 className="heading-lg text-platinum">
            Revenue <span className="text-gold-accent">Impact</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {counters.map((c, i) => (
            <CounterCard key={c.label} {...c} delay={i * 0.1} decimals={c.value % 1 !== 0 ? 1 : 0} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RevenueCounters;
