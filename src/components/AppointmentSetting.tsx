import { motion } from "framer-motion";
import { CalendarCheck, PhoneCall, UserCheck, Briefcase } from "lucide-react";

const steps = [
  { icon: Briefcase, step: "01", title: "ICP Definition", desc: "We map your ideal customer profile with precision targeting criteria." },
  { icon: PhoneCall, step: "02", title: "Outreach Execution", desc: "Multi-touch sequences engage prospects across channels simultaneously." },
  { icon: UserCheck, step: "03", title: "Lead Qualification", desc: "BANT-qualified conversations ensure only real opportunities pass through." },
  { icon: CalendarCheck, step: "04", title: "Appointment Booking", desc: "Pre-qualified meetings land directly on your sales team's calendar." },
];

const AppointmentSetting = () => {
  return (
    <section className="section-navy py-24">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="heading-section">End-to-End Process</p>
          <h2 className="heading-lg text-platinum">
            B2B Appointment <span className="text-gold-accent">Setting</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="card-corporate text-center group"
            >
              <span className="font-display text-3xl font-bold text-gold-accent/20 group-hover:text-gold-accent/40 transition-colors duration-500">{item.step}</span>
              <div className="my-4 mx-auto w-10 h-10 border border-gold-accent/30 flex items-center justify-center">
                <item.icon size={18} className="text-gold-accent" />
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

export default AppointmentSetting;
