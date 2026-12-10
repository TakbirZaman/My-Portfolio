import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { springIOS } from "../lib/motion";
import { skillTags } from "../data/portfolioData";
import { SiLeetcode } from "react-icons/si";
import { ArrowUpRight, ShoppingBag } from "lucide-react";

const tagClass = "bg-slate-50 text-slate-700 border-slate-200";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const categories = ["All", ...Object.keys(skillTags)];

  const displayTags =
    activeCategory === "All"
      ? Object.entries(skillTags)
      : [[activeCategory, skillTags[activeCategory]]];

  return (
    <section id="skills" className="section-padding bg-slate-50" ref={ref}>
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ ...springIOS }}
          className="mb-12"
        >
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle mt-3 max-w-xl">
            Technologies I use across data analysis, professional work, and personal projects.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ ...springIOS, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`inline-flex min-h-11 items-center px-4 py-2 rounded-lg text-sm font-medium border transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.97] ${
                activeCategory === cat
                  ? "bg-primary-600 text-white border-primary-600"
                  : "bg-white text-slate-700 border-slate-200 hover:border-primary-300 hover:text-primary-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skill tags */}
        <div className="space-y-8">
          {displayTags.map(([category, tags], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ ...springIOS, delay: catIdx * 0.08 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
            >
              <h3 className="font-display font-medium text-slate-800 mb-4">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className={`badge border font-medium ${tagClass}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coding Profiles */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ ...springIOS, delay: 0.4 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mt-8"
        >
          <h3 className="font-display font-medium text-slate-800 mb-4">Coding profiles</h3>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://leetcode.com/u/takbirzaman/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-200 hover:border-primary-300 hover:text-primary-700 font-medium text-sm"
            >
              <SiLeetcode size={16} aria-hidden="true" />
              LeetCode
            </a>
            <a
              href="https://www.agensi.io/creators/takbir-zaman-bhuiyan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-200 hover:border-primary-300 hover:text-primary-700 font-medium text-sm"
            >
              <ArrowUpRight size={16} aria-hidden="true" />
              21 agentic skills posted on Agensi
            </a>
            <a
              href="https://takbirzaman.gumroad.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-200 hover:border-primary-300 hover:text-primary-700 font-medium text-sm"
            >
              <ShoppingBag size={16} aria-hidden="true" />
              Products on Gumroad
            </a>
          </div>
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-slate-500 text-sm mt-8"
        >
          Lately I have been putting my free time into agentic AI, and into wiring n8n and GitHub Actions together.
        </motion.p>
      </div>
    </section>
  );
}
