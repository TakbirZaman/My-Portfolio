import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { springIOS, springSoft } from "../lib/motion";
import { GraduationCap, Award, Calendar, MapPin, Trophy } from "lucide-react";
import { education, achievements, personalInfo } from "../data/portfolioData";

const cgpaPercent = (cgpa) => {
  const match = cgpa.match(/([\d.]+)\s*\/\s*([\d.]+)/);
  if (!match) return 100;
  return Math.min(100, (parseFloat(match[1]) / parseFloat(match[2])) * 100);
};

const isAwardItem = (item) => /Dean's Award|Graduated|maximum GPA/i.test(item);

export default function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="section-padding bg-slate-50" ref={ref}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ ...springIOS }}
          className="mb-12"
        >
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">My academic qualifications, relevant coursework, and achievements.</p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ ...springIOS, delay: idx * 0.12 }}
              className="card p-8"
            >

              <div className="relative z-10">
                {/* Icon + degree */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-primary-600 rounded-xl flex items-center justify-center shrink-0">
                    <GraduationCap size={26} className="text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900 leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-primary-600 font-semibold mt-1">{edu.institution}</p>
                  </div>
                </div>

                {/* Meta row */}
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-slate-500" />
                    {edu.period}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-slate-500" />
                    {edu.location}
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold text-primary-600">
                    <Award size={14} />
                    CGPA: {edu.cgpa}
                  </div>
                </div>

                {/* CGPA visual bar */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium text-slate-500">Overall grade</span>
                    <span className="text-xs font-semibold text-primary-600">{edu.cgpa}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={inView ? { scaleX: cgpaPercent(edu.cgpa) / 100 } : {}}
                      transition={{ ...springSoft }}
                      className="h-full origin-left bg-primary-600 rounded-full"
                    />
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-2.5">
                  {edu.highlights.map((item, i) => {
                    const award = isAwardItem(item);
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 "bg-primary-50"`}>
                          {award ? (
                            <Award size={11} className="text-primary-700" aria-hidden="true" />
                          ) : (
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                          )}
                        </div>
                        <span className={`text-sm ${award ? "font-medium text-slate-800" : "text-slate-600"}`}>
                          {item}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ ...springIOS, delay: 0.2 }}
            className="card p-8 mt-8"
          >

            <div className="relative z-10 grid sm:grid-cols-[auto,1fr] gap-6 items-center">
              {/* Photo */}
              <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-slate-200 shadow-sm shrink-0 mx-auto sm:mx-0">
                <img
                  src={personalInfo.photos.deansAward}
                  alt="Takbir Zaman receiving Dean's Award"
                  width="176"
                  height="176"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.parentElement.classList.add("bg-slate-100");
                    e.target.style.display = "none";
                  }}
                />
              </div>

              {/* Achievements list */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center">
                    <Trophy size={17} className="text-primary-700" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">Achievements</h3>
                </div>
                <div className="space-y-2.5">
                  {achievements.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary-50 flex items-center justify-center shrink-0">
                        <Award size={11} className="text-primary-700" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}