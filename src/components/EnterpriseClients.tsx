import { motion } from "framer-motion";

const clients = [
  "Deloitte", "McKinsey & Co.", "JPMorgan", "Goldman Sachs",
  "Accenture", "KPMG", "Bain & Company", "Morgan Stanley",
];

const EnterpriseClients = () => {
  return (
    <section className="section-dark py-16 border-y border-platinum/5">
      <div className="container-narrow">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs font-display tracking-[0.3em] uppercase text-slate-mid mb-10"
        >
          Trusted by Industry Leaders
        </motion.p>
        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-6">
          {clients.map((client, i) => (
            <motion.span
              key={client}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="font-display text-xs tracking-[0.2em] uppercase text-platinum/30 hover:text-gold-accent/60 transition-colors duration-500 cursor-default"
            >
              {client}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnterpriseClients;
