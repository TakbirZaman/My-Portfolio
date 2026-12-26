import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { springIOS } from "../lib/motion";
import { MapPin, GraduationCap, Briefcase, BarChart3 } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const highlights = [
  { icon: GraduationCap, label: "AIUB, BSc CSE", sub: "CGPA 3.76 / 4.0", color: "text-primary-700 bg-primary-50" },
  { icon: Briefcase, label: "WebtrixLab + NNSEL", sub: "Web apps, data tools, automation", color: "text-primary-700 bg-primary-50" },
  { icon: BarChart3, label: "Data & Analytics", sub: "Python • R • SQL", color: "text-primary-700 bg-primary-50" },
  { icon: MapPin, label: "Dhaka, Bangladesh", sub: "Open to remote work", color: "text-primary-700 bg-primary-50" },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="section-padding bg-white" ref={ref}>
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Photo collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ ...springIOS }}
            className="relative h-[480px] max-[380px]:h-[440px]"
          >
            {/* Main photo */}
            <div className="absolute top-0 left-2 sm:left-4 w-52 sm:w-56 h-60 sm:h-64 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <img
                src={personalInfo.photos.about}
                alt="Takbir Zaman Bhuiyan portrait"
                width="224"
                height="256"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.parentElement.classList.add("bg-slate-100");
                  e.target.style.display = "none";
                }}
              />
            </div>

            {/* Secondary photo */}
            <div className="absolute bottom-0 right-2 sm:right-4 w-48 sm:w-52 h-56 sm:h-60 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <img
                src={personalInfo.photos.gallery}
                alt="Takbir collaborating on project"
                width="208"
                height="240"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.parentElement.classList.add("bg-slate-100");
                  e.target.style.display = "none";
                }}
              />
            </div>

            {/* Middle overlap card */}
            <div className="absolute top-1/2 -translate-y-1/2 right-0 left-0 mx-auto w-40 h-44 rounded-2xl bg-primary-600 shadow-sm flex items-center justify-center border-4 border-white pointer-events-none" aria-hidden="true">
              <div className="text-center text-white">
                <p className="font-display font-semibold text-3xl">3+</p>
                <p className="text-xs font-medium opacity-90 mt-1">Years of<br/>Coding</p>
              </div>
            </div>

          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ ...springIOS, delay: 0.15 }}
          >
            <h2 className="section-title mb-5">
              Turning data into decisions with<br />
              <span className="text-primary-700">analytics, AI, and the web.</span>
            </h2>

            <p className="text-slate-600 leading-relaxed mb-4">
              I graduated from <strong className="text-slate-800">AIUB</strong> with a degree in Computer Science and Engineering and a CGPA of <strong className="text-primary-600">3.76</strong>. I clean and model data in Python, R, and SQL, then build tools that put the results in front of the people who use them.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              At <strong className="text-slate-800">WebtrixLab</strong>, I build Next.js applications and n8n workflows that use Gemini and external APIs, checking AI-assisted output before it goes live. During my internship at <strong className="text-slate-800">NN Services & Engineering Ltd. (NNSEL)</strong>, I developed Node.js/Express REST APIs on PostgreSQL and built React interfaces for production apps. My projects include <strong className="text-slate-800">Customer Churn Predictor</strong>, <strong className="text-slate-800">Loan Approval Data Preprocessing</strong>, <strong className="text-slate-800">RidePrice BD</strong>, <strong className="text-slate-800">TechCommerce</strong>, and <strong className="text-slate-800">Air Canvas</strong>.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              I take ownership of work from requirements and analysis through development and deployment. I am open to <strong className="text-slate-800">data analyst, business analyst, and full-stack / AI automation</strong> opportunities in Dhaka and remotely.
            </p>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map(({ icon: Icon, label, sub, color }) => (
                <div key={label} className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-100 bg-slate-50 hover:border-slate-200 transition-colors">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
                    <Icon size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{label}</p>
                    <p className="text-xs text-slate-500">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
