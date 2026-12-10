import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { springIOS } from "../lib/motion";
import { MessageSquare, Bone, Recycle, Brain, Network } from "lucide-react";
import { research } from "../data/portfolioData";

const researchIcons = [MessageSquare, Bone, Recycle, Brain, Network];

export default function Research() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="research" className="section-padding bg-white" ref={ref}>
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ ...springIOS }}
          className="mb-12"
        >
          <h2 className="section-title">Research</h2>
          <p className="section-subtitle">Academic work in machine learning, computer vision, NLP, and graph-based link prediction. Explore the methods below; evaluation reports are not published on this portfolio.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {research.map((item, idx) => {
            const palette = { bg: "bg-primary-50", text: "text-primary-700", border: "border-primary-200" };
            const c = palette;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ ...springIOS, delay: idx * 0.12 }}
                className="card p-6 relative overflow-hidden group flex flex-col"
              >

                {/* Icon */}
                {(() => { const Icon = researchIcons[idx % researchIcons.length]; return (
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${c.bg} ${c.text}`}>
                    <Icon size={22} />
                  </div>
                );})()}

                <span className={`badge text-xs font-semibold mb-3 border self-start ${c.bg} ${c.text} ${c.border}`}>
                  {item.status}
                </span>

                <h3 className="font-display font-semibold text-slate-900 text-lg leading-snug mb-3 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  {item.description}
                </p>

                {/* Metrics */}
                <div className={`flex flex-wrap gap-2 mb-4 p-3 rounded-xl ${c.bg}`}>
                  {Object.entries(item.metrics).map(([key, val]) => (
                    <div key={key} className="flex flex-col items-center px-3 py-1">
                      <span className={`font-display font-semibold text-base ${c.text}`}>{val}</span>
                      <span className="text-xs text-slate-500 capitalize">{key}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="badge bg-slate-50 text-slate-500 border border-slate-200 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
