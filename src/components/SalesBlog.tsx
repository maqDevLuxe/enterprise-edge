import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const posts = [
  {
    date: "Mar 2026",
    category: "Strategy",
    title: "The Death of Cold Outreach: What Enterprise Sales Leaders Need to Know",
    excerpt: "Intent-driven prospecting is replacing spray-and-pray tactics across the Fortune 500.",
  },
  {
    date: "Feb 2026",
    category: "Technology",
    title: "How AI Data Enrichment Is Reshaping B2B Pipeline Generation",
    excerpt: "Machine learning models now predict buyer readiness with 89% accuracy.",
  },
  {
    date: "Jan 2026",
    category: "Case Study",
    title: "From 0 to $50M Pipeline: A SaaS Enterprise Case Study",
    excerpt: "How we helped a mid-market SaaS company build a $50M qualified pipeline in 12 months.",
  },
];

const SalesBlog = () => {
  return (
    <section id="insights" className="section-dark py-24">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <p className="heading-section">Latest Insights</p>
            <h2 className="heading-lg text-platinum">
              B2B Sales <span className="text-gold-accent">Intelligence</span>
            </h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-xs font-display tracking-[0.15em] uppercase text-gold-accent hover:text-gold-accent/80 transition-colors">
            View All <ArrowUpRight size={14} />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="card-corporate group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-display tracking-[0.2em] uppercase text-gold-accent">{post.category}</span>
                <span className="text-platinum/20">—</span>
                <span className="text-[10px] text-platinum/40">{post.date}</span>
              </div>
              <h3 className="font-display text-sm tracking-wider uppercase text-platinum mb-3 group-hover:text-gold-accent transition-colors duration-300 leading-relaxed">
                {post.title}
              </h3>
              <p className="text-platinum/50 font-light text-sm leading-relaxed">{post.excerpt}</p>
              <div className="mt-6 flex items-center gap-2 text-gold-accent/60 group-hover:text-gold-accent transition-colors">
                <span className="text-[10px] font-display tracking-[0.15em] uppercase">Read More</span>
                <ArrowUpRight size={12} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SalesBlog;
