import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Users,
  Code,
  Mail,
  FileText,
  Award,
  Copy,
  Check,
  Github,
  Linkedin,
  Instagram,
  ArrowUpRight,
} from "lucide-react";
import { RevealOnScroll } from "../../utils/Reveal";
import { SectionHeader } from "../../utils/SectionHeader";
import { profile, achievements, publications } from "../../../data/portfolio";
import formal2 from "./Images/formal2.jpg";
import formal6 from "./Images/formal6.jpg";
import formal7 from "./Images/formal7.jpg";
import formal8 from "./Images/formal8.jpg";

const photos = [formal8, formal7, formal6, formal2];
const achievementIcons = { trophy: Trophy, code: Code, users: Users };

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socials = [
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: Linkedin },
  { label: "GitHub", href: profile.socials.github, Icon: Github },
  { label: "X / Twitter", href: profile.socials.x, Icon: XIcon },
  { label: "Instagram", href: profile.socials.instagram, Icon: Instagram },
];

const Page6 = () => {
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % photos.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="flex flex-col items-center px-4 sm:px-6 lg:px-8 py-24 min-h-screen">
      <div className="w-full max-w-6xl">
        <SectionHeader
          index="05"
          eyebrow="Contact"
          title="Let's build something"
          subtitle="I'm open to full-time roles, remote work with US/EU overlap, and interesting collaborations. My inbox is always open."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left column */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <RevealOnScroll>
              <div className="rounded-3xl p-8 md:p-10 border border-white/10 dark:border-gray-900/10 bg-[#0F1624]/80 dark:bg-white/80 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/20 rounded-full blur-[90px] pointer-events-none" />

                <p className="text-sm text-gray-400 dark:text-gray-600 mb-2">Drop me a line</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-xl sm:text-2xl md:text-3xl font-bold text-white dark:text-gray-900 hover:text-blue-300 dark:hover:text-blue-700 transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-white/15 dark:border-gray-900/15 bg-white/5 dark:bg-gray-900/5 text-gray-300 dark:text-gray-700 hover:border-blue-400/50 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} className="text-current" /> Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 mt-8">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors shadow-[0_0_20px_rgba(37,99,235,0.35)]"
                  >
                    <Mail size={18} className="text-current" /> Say hello
                  </a>
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 dark:border-gray-900/20 text-gray-200 dark:text-gray-800 font-semibold hover:border-blue-400 transition-colors"
                  >
                    View résumé <ArrowUpRight size={18} className="text-current" />
                  </a>
                </div>

                <ul className="flex gap-3 mt-8">
                  {socials.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="flex items-center justify-center w-11 h-11 rounded-xl border border-white/10 dark:border-gray-900/10 bg-white/5 dark:bg-gray-900/5 text-gray-400 dark:text-gray-700 hover:text-white dark:hover:text-gray-900 hover:border-blue-400/50 hover:-translate-y-0.5 transition-all"
                      >
                        <Icon size={20} className="text-current" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>

            {/* Recognitions */}
            <RevealOnScroll delay={0.1}>
              <div className="rounded-3xl p-6 md:p-8 border border-white/10 dark:border-gray-900/10 bg-[#0F1624]/80 dark:bg-white/80 backdrop-blur-sm">
                <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-[0.2em] mb-4">
                  Recognition
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {achievements.map((a) => {
                    const Icon = achievementIcons[a.icon] ?? Trophy;
                    const tone =
                      a.icon === "trophy"
                        ? "text-amber-300 dark:text-amber-600"
                        : "text-blue-300 dark:text-blue-700";
                    return (
                      <li
                        key={a.title}
                        className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] dark:bg-gray-900/5 border border-white/5 dark:border-gray-900/5"
                      >
                        <Icon size={20} className={`${tone} flex-shrink-0 mt-0.5`} />
                        <div>
                          <p className="text-sm font-semibold text-gray-100 dark:text-gray-900 leading-snug">
                            {a.title}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-600 mt-0.5">
                            {a.subtitle}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </RevealOnScroll>

            {/* Publication */}
            <RevealOnScroll delay={0.2}>
              <div className="rounded-3xl p-6 md:p-8 border border-blue-500/30 dark:border-blue-300 bg-gradient-to-br from-blue-900/40 to-purple-900/30 dark:from-blue-100 dark:to-purple-100 relative overflow-hidden group">
                <FileText
                  aria-hidden
                  className="absolute -right-4 -top-4 w-32 h-32 text-white/5 dark:text-blue-900/10"
                />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-4">
                    <Award size={18} className="text-amber-300 dark:text-amber-600" />
                    <span className="text-[11px] font-bold text-blue-200 dark:text-blue-800 uppercase tracking-[0.2em]">
                      Research &amp; publications
                    </span>
                  </div>
                  <ul className="space-y-4">
                    {publications.map((p, i) => (
                      <li
                        key={p.venue}
                        className={i > 0 ? "pt-4 border-t border-white/10 dark:border-blue-900/10" : ""}
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-300 dark:text-blue-700 mb-1">
                          {p.role} · {p.venue}
                        </p>
                        <h3
                          className={`font-bold text-white dark:text-gray-900 leading-snug ${
                            i === 0 ? "text-lg md:text-xl" : "text-base"
                          }`}
                        >
                          {p.title}
                        </h3>
                        <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 dark:text-emerald-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          {p.status}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Photo */}
          <RevealOnScroll delay={0.2} className="lg:col-span-2 min-h-[460px] lg:min-h-0">
            <div className="relative h-full min-h-[460px] lg:min-h-[680px] rounded-3xl overflow-hidden border border-white/10 dark:border-gray-900/10 shadow-2xl">
              <AnimatePresence initial={false}>
                <motion.img
                  key={index}
                  src={photos[index]}
                  alt="Portrait of Jay Bhuptani"
                  loading="lazy"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f] via-[#0a192f]/10 to-transparent dark:from-white/90 pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-3xl font-bold text-white dark:text-gray-900">{profile.name}</p>
                <p className="text-blue-300 dark:text-blue-700 font-medium">{profile.title}</p>
              </div>
              <div className="absolute top-4 right-4 flex gap-1.5">
                {photos.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === index ? "w-6 bg-white" : "w-2 bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>

        <footer className="mt-20 pt-8 border-t border-white/10 dark:border-gray-900/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500 dark:text-gray-600">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Built with React, Tailwind CSS &amp; Framer Motion.</p>
        </footer>
      </div>
    </section>
  );
};

export default Page6;
