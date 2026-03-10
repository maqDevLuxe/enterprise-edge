import { motion } from "framer-motion";
import { Shield, Lock, FileCheck, Server } from "lucide-react";

const compliance = [
  { icon: Shield, title: "GDPR Compliant", desc: "Full compliance with European data protection regulations across all operations." },
  { icon: Lock, title: "SOC 2 Type II", desc: "Annual audits verify our security controls meet enterprise-grade standards." },
  { icon: FileCheck, title: "CCPA Adherent", desc: "California Consumer Privacy Act compliance baked into every data process." },
  { icon: Server, title: "ISO 27001", desc: "Information security management systems certified to international standards." },
];

const SecurityCompliance = () => {
  return (
    <section id="compliance" className="section-navy py-24">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="heading-section">Enterprise Security</p>
          <h2 className="heading-lg text-platinum">
            Security & <span className="text-gold-accent">Compliance</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {compliance.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="card-corporate text-center group"
            >
              <div className="mx-auto w-14 h-14 border border-gold-accent/20 flex items-center justify-center mb-4 group-hover:border-gold-accent/50 transition-colors duration-500">
                <item.icon size={22} className="text-gold-accent" />
              </div>
              <h3 className="font-display text-xs tracking-wider uppercase text-platinum mb-2">{item.title}</h3>
              <p className="text-platinum/50 font-light text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecurityCompliance;
