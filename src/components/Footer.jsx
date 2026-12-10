import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-display font-semibold text-2xl text-white mb-1">
              TZ<span className="text-primary-400">.</span>
            </p>
            <p className="text-sm">{personalInfo.name} · {personalInfo.title} · Dhaka, Bangladesh</p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-sm">
            {["About", "Skills", "Experience", "Projects", "Research", "Education", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="inline-flex min-h-11 items-center px-2 rounded hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {[
              { icon: FaGithub, href: personalInfo.github, label: "GitHub" },
              { icon: FaLinkedinIn, href: personalInfo.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:bg-primary-600 hover:text-white transition-colors duration-200"
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-sm">
          <p>
            © {year} Takbir Zaman Bhuiyan · Built with React, Tailwind CSS and Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
