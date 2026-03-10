import { motion } from "framer-motion";

const integrations = [
  { name: "Salesforce", category: "CRM" },
  { name: "HubSpot", category: "CRM" },
  { name: "Marketo", category: "Marketing" },
  { name: "Pardot", category: "Marketing" },
  { name: "Outreach", category: "Sales" },
  { name: "SalesLoft", category: "Sales" },
  { name: "ZoomInfo", category: "Data" },
  { name: "Snowflake", category: "Data" },
];

const CRMIntegrations = () => {
  return (
    <section id="integrations" className="section-dark py-24">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="heading-section">Seamless Connectivity</p>
          <h2 className="heading-lg text-platinum">
            CRM <span className="text-gold-accent">Integrations</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
          <p className="body-lg text-platinum/60 max-w-2xl mx-auto mt-6">
            Native integrations with the enterprise tech stack you already use.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {integrations.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="card-corporate text-center py-10 group"
            >
              <p className="text-[10px] font-display tracking-[0.2em] uppercase text-gold-accent/50 mb-2">{item.category}</p>
              <p className="font-display text-sm tracking-wider uppercase text-platinum group-hover:text-gold-accent transition-colors duration-300">{item.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CRMIntegrations;
