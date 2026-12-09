import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Download, MapPin, ChevronDown } from "lucide-react";
import { RevealOnScroll } from "../../utils/Reveal";
import { MagneticButton } from "../../utils/MagneticButton";
import { HackerText } from "../../utils/HackerText";
import PropTypes from "prop-types";
import StarBackground from "../StarBackground";
import { CountUp } from "../../utils/CountUp";
import Hero3D from "../../fun/Hero3D";
import { profile, stats } from "../../../data/portfolio";

const Page1 = ({ onNavigate, webMode = false, onToggleWeb, lightMode = false }) => {
  const { roles } = profile;
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [roles.length]);

  // Subtle 3D tilt on the name
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 30 });
  const springY = useSpring(y, { stiffness: 200, damping: 30 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-8deg", "8deg"]);
  const glowX = useTransform(springX, [-0.5, 0.5], ["-35vw", "35vw"]);
  const glowY = useTransform(springY, [-0.5, 0.5], ["-30vh", "30vh"]);

  const handleMouseMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      aria-label="Introduction"
      className="relative w-full min-h-screen flex flex-col justify-center items-center text-center px-4 pt-24 pb-16 overflow-hidden bg-[#0a192f] dark:bg-[#F1DEDC]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <StarBackground />
      {onToggleWeb && <Hero3D active={webMode} onToggle={onToggleWeb} lightMode={lightMode} />}

      {/* Cursor-following glow */}
      <motion.div
        aria-hidden
        style={{ x: glowX, y: glowY }}
        className="absolute left-1/2 top-1/2 -ml-[18rem] -mt-[18rem] w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18),transparent_60%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.12),transparent_60%)] pointer-events-none"
      />

      {/* Ambient glows */}
      <div className="absolute top-1/4 -left-20 w-[30rem] h-[30rem] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[30rem] h-[30rem] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center w-full max-w-5xl">
        {/* Availability badge */}
        <RevealOnScroll delay={0.05}>
          <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 mb-8 rounded-full border border-emerald-400/20 dark:border-emerald-700/30 bg-emerald-400/5 dark:bg-emerald-600/10 text-xs md:text-sm text-emerald-200 dark:text-emerald-800 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-medium">Open to opportunities</span>
            <span className="hidden sm:inline text-emerald-200/40 dark:text-emerald-900/40">|</span>
            <span className="inline-flex items-center gap-1 text-gray-300 dark:text-gray-700">
              <MapPin size={13} className="text-emerald-300 dark:text-emerald-700" />
              {profile.location}
            </span>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <p className="text-sm md:text-base font-mono uppercase tracking-[0.35em] text-blue-200/70 dark:text-blue-800 mb-3">
            Hello, I&apos;m
          </p>
        </RevealOnScroll>

        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="mb-6 px-4"
        >
          <RevealOnScroll delay={0.2}>
            <h1 className="text-6xl sm:text-7xl lg:text-9xl font-bold tracking-tighter flex flex-col sm:flex-row gap-1 sm:gap-6 items-center justify-center drop-shadow-2xl">
              <span className="text-white dark:text-gray-900">
                <HackerText text="Jay" />
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient-text">
                <HackerText text="Bhuptani" />
              </span>
            </h1>
          </RevealOnScroll>
        </motion.div>

        <RevealOnScroll delay={0.3} className="w-full">
          <div
            className="h-10 md:h-16 mb-8 overflow-hidden relative flex justify-center"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0, filter: "blur(8px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -20, opacity: 0, filter: "blur(8px)" }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="absolute text-2xl md:text-4xl font-semibold text-gray-200 dark:text-gray-800"
              >
                {roles[index]}
              </motion.div>
            </AnimatePresence>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.4}>
          <p className="max-w-2xl mx-auto text-gray-400 dark:text-gray-700 text-base md:text-xl leading-relaxed mb-10">
            I build and ship production web apps with{" "}
            <span className="text-blue-300 dark:text-blue-700 font-semibold">React</span>,{" "}
            <span className="text-purple-300 dark:text-purple-700 font-semibold">Next.js</span>,{" "}
            <span className="text-pink-300 dark:text-pink-700 font-semibold">Node.js</span> and{" "}
            <span className="text-amber-300 dark:text-amber-700 font-semibold">PostgreSQL</span>, from
            geospatial dashboards at ISRO to a docs platform 50+ enterprise clients use, with a
            focus on reliable backends and clean developer experience.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.5}>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <MagneticButton strength={30}>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate("page5")}
                className="group relative px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center gap-3 overflow-hidden transition-all shadow-[0_0_20px_rgba(37,99,235,0.45)] hover:shadow-[0_0_32px_rgba(37,99,235,0.7)]"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                View Projects
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </MagneticButton>

            <MagneticButton strength={30}>
              <a
                href={profile.resume}
                download="Jay_Bhuptani_Resume.pdf"
                className="group px-8 py-4 rounded-full border border-gray-600 dark:border-gray-500 text-gray-200 dark:text-gray-800 font-bold flex items-center gap-3 hover:border-blue-400 hover:text-blue-300 dark:hover:text-blue-700 transition-all backdrop-blur-sm bg-white/5"
              >
                Download CV
                <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
              </a>
            </MagneticButton>
          </div>
        </RevealOnScroll>

        {/* Stat strip */}
        <RevealOnScroll delay={0.6} className="w-full">
          <dl className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-white/10 dark:border-gray-900/10 bg-white/10 dark:bg-gray-900/10 max-w-3xl mx-auto">
            {stats.map((s) => (
              <div
                key={s.label}
                className="group flex flex-col items-center justify-center gap-1 px-4 py-5 bg-[#0a192f]/90 dark:bg-[#F1DEDC]/95 backdrop-blur hover:bg-[#0F1624] dark:hover:bg-white/80 transition-colors cursor-default"
              >
                <dt className="order-2 text-[11px] md:text-xs uppercase tracking-wider text-gray-400 dark:text-gray-600">
                  {s.label}
                </dt>
                <dd className="order-1 text-2xl md:text-3xl font-bold text-white dark:text-gray-900 group-hover:text-blue-300 dark:group-hover:text-blue-700 group-hover:-translate-y-0.5 transition-all">
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </RevealOnScroll>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        aria-label="Scroll to About section"
        onClick={() => onNavigate && onNavigate("page2")}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 text-gray-500 dark:text-gray-600 hover:text-blue-300 dark:hover:text-blue-700 transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-mono">Scroll</span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>
    </section>
  );
};

Page1.propTypes = {
  onNavigate: PropTypes.func,
  webMode: PropTypes.bool,
  onToggleWeb: PropTypes.func,
  lightMode: PropTypes.bool,
};

export default Page1;
