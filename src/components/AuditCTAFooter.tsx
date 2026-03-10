import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

const AuditCTAFooter = () => {
  const [email, setEmail] = useState("");

  return (
    <>
      {/* CTA Section */}
      <section id="audit" className="section-navy py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: "radial-gradient(circle, hsl(220 20% 95%) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />

        <div className="container-narrow relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="heading-section">Get Started</p>
            <h2 className="heading-lg text-platinum mb-6">
              Request Your Free <span className="text-gold-accent">Pipeline Audit</span>
            </h2>
            <div className="divider-gold mx-auto mb-8" />
            <p className="body-lg text-platinum/60 mb-12">
              Our team will analyze your current pipeline, identify gaps, and deliver a custom strategy
              to accelerate your enterprise revenue.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 bg-surface-dark/50 border border-platinum/10 text-platinum placeholder:text-platinum/30 font-light text-sm focus:outline-none focus:border-gold-accent/50 transition-colors"
              />
              <button className="btn-primary-corporate whitespace-nowrap">
                Request Audit <ArrowRight size={14} />
              </button>
            </motion.div>

            <p className="text-[10px] text-platinum/30 mt-4">No commitment required. GDPR compliant.</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="section-dark py-16 border-t border-platinum/5">
        <div className="container-narrow">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div>
              <p className="font-display text-sm tracking-[0.3em] uppercase text-platinum mb-4">
                Apex<span className="text-gold-accent">Lead</span>
              </p>
              <p className="text-platinum/40 font-light text-sm leading-relaxed">
                Enterprise-grade B2B lead generation powered by AI data intelligence.
              </p>
            </div>

            <div>
              <p className="font-display text-[10px] tracking-[0.2em] uppercase text-gold-accent mb-4">Services</p>
              <ul className="space-y-2">
                {["Lead Generation", "Appointment Setting", "Data Intelligence", "CRM Integration"].map((s) => (
                  <li key={s}><a href="#" className="text-sm text-platinum/40 hover:text-gold-accent transition-colors font-light">{s}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-display text-[10px] tracking-[0.2em] uppercase text-gold-accent mb-4">Company</p>
              <ul className="space-y-2">
                {["About Us", "Careers", "Case Studies", "Blog"].map((s) => (
                  <li key={s}><a href="#" className="text-sm text-platinum/40 hover:text-gold-accent transition-colors font-light">{s}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-display text-[10px] tracking-[0.2em] uppercase text-gold-accent mb-4">Contact</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm text-platinum/40 font-light">
                  <Mail size={14} className="text-gold-accent/50" /> info@apexlead.com
                </li>
                <li className="flex items-center gap-3 text-sm text-platinum/40 font-light">
                  <Phone size={14} className="text-gold-accent/50" /> +1 (212) 555-0190
                </li>
                <li className="flex items-center gap-3 text-sm text-platinum/40 font-light">
                  <MapPin size={14} className="text-gold-accent/50" /> New York, NY
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-platinum/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-platinum/30">© 2026 Apex Lead Group. All rights reserved.</p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((s) => (
                <a key={s} href="#" className="text-[10px] text-platinum/30 hover:text-gold-accent transition-colors">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default AuditCTAFooter;
