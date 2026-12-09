import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Github,
  Linkedin,
  Instagram,
  ArrowRight,
  Mail,
  FileText,
  Copy,
  Check,
  MapPin,
} from "lucide-react";
import PropTypes from "prop-types";
import { profile, experiences, skillGroups } from "../../data/portfolio";

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const skillCount = skillGroups.reduce((n, g) => n + g.items.length, 0);
const current = experiences.find((e) => e.current);

const navItems = [
  { title: "Home", id: "page1", blurb: "Where it all begins.", meta: profile.roles.slice(0, 2).join(" · ") },
  { title: "About", id: "page2", blurb: "Who I am and what I care about.", meta: `${profile.title} · ${profile.location}` },
  { title: "Skills", id: "page3", blurb: "The toolkit I ship and support with.", meta: `${skillCount} skills across ${skillGroups.length} areas` },
  { title: "Experience", id: "page4", blurb: "Where I've worked and what I delivered.", meta: `${experiences.length} roles · ISRO, Eurusys, Adiance, Data Vidwan` },
  { title: "Projects", id: "page5", blurb: "Products I've designed, built and shipped.", meta: "DuoTrack · philmyyshitt · EarlyAid · UptoDate" },
  { title: "Contact", id: "page6", blurb: "Let's talk about your next integration.", meta: profile.email },
];

const socials = [
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: Linkedin },
  { label: "GitHub", href: profile.socials.github, Icon: Github },
  { label: "X / Twitter", href: profile.socials.x, Icon: XIcon },
  { label: "Instagram", href: profile.socials.instagram, Icon: Instagram },
];

// Circular reveal that grows out of the menu button (top-right corner)
const ORIGIN = "calc(100% - 3.5rem) 3.5rem";
const panel = {
  hidden: { clipPath: `circle(0% at ${ORIGIN})` },
  visible: {
    clipPath: `circle(150% at ${ORIGIN})`,
    transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
  },
  exit: {
    clipPath: `circle(0% at ${ORIGIN})`,
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.1 },
  },
};

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const item = {
  hidden: { opacity: 0, y: 40, rotateX: -40 },
  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.2 } },
};

const useAbuDhabiTime = () => {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dubai",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(t);
  }, []);
  return time;
};

const OverlayNav = ({ onClose, onNavigate, activePage }) => {
  const activeIndex = Math.max(0, navItems.findIndex((n) => n.title === activePage));
  const [hovered, setHovered] = useState(activeIndex);
  const [copied, setCopied] = useState(false);
  const time = useAbuDhabiTime();
  const preview = navItems[hovered];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <motion.div
      variants={panel}
      initial="hidden"
      animate="visible"
      exit="exit"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      data-lenis-prevent
      className="fixed inset-0 z-[100] bg-[#070f1f] text-white overflow-hidden"
    >
      {/* Background: grid + glow that follows the hovered item */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <motion.div
        aria-hidden
        className="absolute left-[10%] w-[34rem] h-[34rem] rounded-full bg-blue-600/25 blur-[140px] pointer-events-none"
        animate={{ top: `${8 + hovered * 13}%` }}
        transition={{ type: "spring", stiffness: 60, damping: 18 }}
      />

      {/* Top bar */}
      <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 md:px-12 py-6">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-gray-500">
          Menu
        </span>
        <motion.button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          autoFocus
          whileHover={{ rotate: 90, scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors"
        >
          <X size={26} className="text-current" />
        </motion.button>
      </div>

      <div className="relative z-10 h-full grid md:grid-cols-[1.2fr_1fr]">
        {/* Navigation list */}
        <nav className="flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-20 pb-28 md:py-0">
          <motion.ul
            variants={list}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-1 md:space-y-2"
            style={{ perspective: 800 }}
            onMouseLeave={() => setHovered(activeIndex)}
          >
            {navItems.map((n, i) => {
              const isActive = i === activeIndex;
              const isHot = i === hovered;
              return (
                <motion.li key={n.id} variants={item} style={{ transformOrigin: "bottom" }}>
                  <button
                    type="button"
                    onClick={() => onNavigate(n.id)}
                    onMouseEnter={() => setHovered(i)}
                    onFocus={() => setHovered(i)}
                    aria-current={isActive ? "page" : undefined}
                    className="group w-full flex items-center gap-4 md:gap-6 py-1 text-left bg-transparent"
                  >
                    <span
                      className={`w-8 font-mono text-xs md:text-sm transition-colors ${
                        isHot ? "text-blue-400" : "text-gray-600"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span className="relative pr-6">
                      <motion.span
                        animate={{ x: isHot ? 16 : 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className={`block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[1.05] transition-colors duration-300 ${
                          isHot ? "text-white" : "text-transparent"
                        }`}
                        style={{ WebkitTextStroke: isHot ? "0px" : "1px rgba(255,255,255,0.28)" }}
                      >
                        {n.title}
                      </motion.span>
                    </span>
                    <motion.span
                      animate={{ opacity: isHot ? 1 : 0, x: isHot ? 0 : -12 }}
                      className="hidden sm:block text-blue-400"
                    >
                      <ArrowRight size={32} className="text-current" />
                    </motion.span>
                    {isActive && (
                      <span className="ml-auto hidden md:inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        You are here
                      </span>
                    )}
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        </nav>

        {/* Preview + quick actions (desktop) */}
        <motion.aside
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0, transition: { delay: 0.45, duration: 0.6 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          className="hidden md:flex flex-col justify-center gap-8 px-12 lg:px-16 border-l border-white/5 bg-white/[0.02]"
        >
          <div className="min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={preview.id}
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-mono text-8xl font-black text-white/[0.06] leading-none select-none">
                  0{hovered + 1}
                </p>
                <h3 className="-mt-8 text-3xl font-bold text-white">{preview.title}</h3>
                <p className="mt-3 text-lg text-gray-300">{preview.blurb}</p>
                <p className="mt-2 text-sm text-blue-300/80">{preview.meta}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {current && (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Currently
              </p>
              <p className="mt-2 font-semibold text-white">{current.role}</p>
              <p className="text-sm text-gray-400">{current.company}</p>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
            >
              {copied ? <Check size={16} className="text-current" /> : <Mail size={16} className="text-current" />}
              {copied ? "Email copied" : "Copy email"}
              {!copied && <Copy size={14} className="text-current opacity-60" />}
            </button>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 hover:border-blue-400 text-sm font-semibold text-gray-200 transition-colors"
            >
              <FileText size={16} className="text-current" /> Resume
            </a>
          </div>

          <ul className="flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <motion.a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  whileHover={{ y: -3 }}
                  className="flex items-center justify-center w-11 h-11 rounded-xl border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-blue-400/50 transition-colors"
                >
                  <Icon size={20} className="text-current" />
                </motion.a>
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.6 } }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        className="absolute bottom-0 inset-x-0 z-20 flex flex-wrap items-center justify-between gap-3 px-6 md:px-12 py-6 text-xs font-mono text-gray-500 border-t border-white/5"
      >
        <span className="inline-flex items-center gap-2">
          <MapPin size={14} className="text-current" /> {profile.location} · {time} GST
        </span>
        <span className="md:hidden flex gap-4">
          {socials.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-gray-400 hover:text-white">
              <Icon size={18} className="text-current" />
            </a>
          ))}
        </span>
        <span className="hidden md:inline">Press Esc to close</span>
      </motion.div>
    </motion.div>
  );
};

OverlayNav.propTypes = {
  onClose: PropTypes.func.isRequired,
  onNavigate: PropTypes.func.isRequired,
  activePage: PropTypes.string,
};

export default OverlayNav;
