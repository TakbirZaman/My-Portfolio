import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Download, ArrowDown } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { personalInfo, stats } from "../data/portfolioData";
import { springIOS, springPress, iosItem, iosStagger } from "../lib/motion";

const container = iosStagger;
const item = iosItem;

const socials = [
  { icon: FaGithub, href: personalInfo.github, label: "GitHub" },
  { icon: FaLinkedinIn, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

export default function Hero() {
  // Gentle iOS-style parallax: the photo drifts slower than the page.
  // MotionConfig reducedMotion="user" disables this transform automatically.
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 800], [0, 48]);

  return (
    <section id="hero" className="relative flex items-center overflow-hidden bg-slate-50 pt-16">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.p variants={item} className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-700">
              <span className="h-2 w-2 rounded-full bg-primary-600" aria-hidden="true" />
              Open to data & business analyst, full-stack, and AI automation roles
            </motion.p>

            <motion.h1 variants={item} className="font-display text-5xl font-semibold leading-tight text-slate-900 md:text-6xl lg:text-7xl">
              Hi, I&apos;m <span className="text-primary-700">Takbir</span>
            </motion.h1>

            <motion.p variants={item} className="mt-4 font-display text-xl font-medium text-slate-700 md:text-2xl">
              {personalInfo.title}
            </motion.p>

            <motion.p variants={item} className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
              {personalInfo.bio}
            </motion.p>

            <motion.p variants={item} className="mt-4 text-sm font-medium text-slate-700">
              {personalInfo.tagline}
            </motion.p>
            <motion.p variants={item} className="mt-1 text-sm text-slate-600">
              AIUB graduate · <span className="tabular-nums">3.76 / 4.0</span> CGPA · Two-time Dean&apos;s Award recipient
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
              <motion.a
                href="#projects"
                className="btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={springPress}
              >
                Explore selected work
                <ArrowDown size={16} aria-hidden="true" />
              </motion.a>
              <motion.a
                href={personalInfo.resumeUrl}
                download="TakbirZamanBhuiyan_Resume.pdf"
                type="application/pdf"
                aria-label="Download resume PDF"
                className="btn-outline"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={springPress}
              >
                <Download size={16} aria-hidden="true" />
                Download resume
              </motion.a>
            </motion.div>

            <motion.div variants={item} className="mt-8 flex items-center gap-4">
              <span className="text-sm font-medium text-slate-500">Find me on</span>
              <div className="flex gap-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    transition={springPress}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors duration-200 hover:border-primary-300 hover:text-primary-700"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </motion.a>
                ))}
              </div>
              <a href="#contact" className="text-sm font-medium text-primary-700 underline underline-offset-4">
                Discuss a role
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ ...springIOS, delay: 0.12 }}
            style={{ y: photoY }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative h-80 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm md:h-96 md:w-80">
              <img
                src={personalInfo.photos.hero}
                alt="Takbir Zaman Bhuiyan, data and business analyst, full-stack developer"
                width="320"
                height="384"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="grid w-full max-w-sm grid-cols-3 gap-4 text-center">
              {stats.slice(1).map(({ label, value, suffix }) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={springPress}
                  className="rounded-2xl border border-slate-200 bg-white p-3"
                >
                  <p className="font-display text-xl font-semibold tabular-nums text-slate-900">
                    {value}
                    <span className="text-sm font-medium text-primary-700">{suffix}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
