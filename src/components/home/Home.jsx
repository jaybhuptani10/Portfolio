import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import "./home.css";
import {
  AnimatePresence,
  motion,
  useScroll as useFramerScroll,
  useSpring,
} from "framer-motion";
import Left from "./Left";
import Right from "./Right";
import Page1 from "./Pages/Page1";
import Page2 from "./Pages/Page2";
import SkillsSection from "./Pages/Page3";
import Page4 from "./Pages/Page4";
import Page5 from "./Pages/Page5";
import Page6 from "./Pages/Page6";
import { useLocation } from "react-router-dom";
import OverlayNav from "../nav/OverlayNav";
import { Plane } from "lucide-react";
import { useScroll } from "../utils/SmoothScroll";
import Slider from "./Pages/Slider";
import WebShooter from "../fun/WebShooter";

const SECTIONS = [
  { id: "page1", name: "Home" },
  { id: "page2", name: "About" },
  { id: "page3", name: "Skills" },
  { id: "page4", name: "Experience" },
  { id: "page5", name: "Projects" },
  { id: "page6", name: "Contact" },
];

const planeVariants = {
  initial: { top: "-10%", left: "50%", x: "-50%", opacity: 0, rotate: 135, scale: 0.5 },
  animate: {
    top: "110%",
    left: "50%",
    x: "-50%",
    opacity: 1,
    rotate: 135,
    scale: 1.5,
    transition: { duration: 2, ease: "easeInOut", opacity: { duration: 0.2 } },
  },
};

const Home = () => {
  const location = useLocation();
  const { index } = location.state || {};
  const [navbar, setNavbar] = useState(false);
  const [currentPage, setCurrentPage] = useState("Home");
  const [lightMode, setLightMode] = useState(false);
  const [isFlying, setIsFlying] = useState(false);
  const [webMode, setWebMode] = useState(false);
  const toggleWeb = useCallback(() => setWebMode((w) => !w), []);

  const lenisRef = useScroll();

  // Top scroll-progress bar
  const { scrollYProgress } = useFramerScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

  const page1Ref = useRef(null);
  const page2Ref = useRef(null);
  const page3Ref = useRef(null);
  const page4Ref = useRef(null);
  const page5Ref = useRef(null);
  const page6Ref = useRef(null);

  const refs = useMemo(
    () => ({
      page1: page1Ref,
      page2: page2Ref,
      page3: page3Ref,
      page4: page4Ref,
      page5: page5Ref,
      page6: page6Ref,
    }),
    [],
  );

  const scrollToPage = useCallback(
    (ref, opts) => {
      if (!ref?.current) return;
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(ref.current, opts);
      } else {
        ref.current.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenisRef],
  );

  const handleNavigation = (id) => {
    const targetRef = refs[id];
    if (!targetRef?.current) return;

    setNavbar(false);

    const targetIndex = SECTIONS.findIndex((s) => s.id === id);
    const currentIndex = SECTIONS.findIndex((s) => s.name === currentPage);
    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    // Long jumps downward get the paper-plane flourish
    if (targetIndex - currentIndex > 1 && !prefersReducedMotion) {
      setIsFlying(true);
      scrollToPage(targetRef, { duration: 2 });
      setTimeout(() => setIsFlying(false), 2000);
    } else {
      scrollToPage(targetRef);
    }
  };

  // Deep-link from router state (e.g. navigate("/", { state: { index: 2 } }))
  useEffect(() => {
    if (index === undefined) return;
    const timer = setTimeout(() => {
      const target = SECTIONS[index];
      if (target) scrollToPage(refs[target.id]);
    }, 100);
    return () => clearTimeout(timer);
  }, [index, scrollToPage, refs]);

  // Active section detection
  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      let closest = null;
      let minDistance = Infinity;

      SECTIONS.forEach((section) => {
        const el = refs[section.id].current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // Section containing the viewport centre wins outright
        const distance =
          rect.top <= viewportCenter && rect.bottom >= viewportCenter
            ? 0
            : Math.min(Math.abs(rect.top - viewportCenter), Math.abs(rect.bottom - viewportCenter));
        if (distance < minDistance) {
          minDistance = distance;
          closest = section.name;
        }
      });

      if (closest) setCurrentPage((prev) => (prev === closest ? prev : closest));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [refs]);

  // Close overlay menu with Escape, and pause page scrolling while it is open
  useEffect(() => {
    if (!navbar) return;
    const lenis = lenisRef?.current;
    lenis?.stop();
    const onKey = (e) => e.key === "Escape" && setNavbar(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [navbar, lenisRef]);

  // Cursor spotlight: feed pointer position into the hovered .spotlight card
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const sectionClass = "inside-class w-full dark:bg-[#F1DEDC] scroll-mt-0";

  return (
    <div
      className={`Main flex relative ${
        lightMode ? "dark bg-[#F1DEDC]" : "bg-[#0a192f]"
      }`}
    >
      <a
        href="#page2"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white"
      >
        Skip to content
      </a>

      <motion.div
        aria-hidden
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[200] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
        style={{ scaleX: progress }}
      />

      {isFlying && (
        <motion.div
          className="fixed z-[9999] pointer-events-none"
          variants={planeVariants}
          initial="initial"
          animate="animate"
        >
          <Plane
            size={140}
            className="text-blue-500 fill-blue-500/20 drop-shadow-[0_0_20px_rgba(59,130,246,0.8)]"
          />
        </motion.div>
      )}

      <div className="left sm:z-50">
        <Left onNavigate={handleNavigation} />
      </div>

      <main className="centre">
        <section id="page1" ref={page1Ref} className={`${sectionClass} min-h-screen relative`}>
          <div className="theme-shifter z-20">
            <Slider setLightMode={setLightMode} />
          </div>
          <Page1 onNavigate={handleNavigation} webMode={webMode} onToggleWeb={toggleWeb} lightMode={lightMode} />
        </section>

        <section id="page2" ref={page2Ref} className={sectionClass}>
          <Page2 />
        </section>

        <section id="page3" ref={page3Ref} className={`${sectionClass} z-10`}>
          <SkillsSection />
        </section>

        <section id="page4" ref={page4Ref} className={`${sectionClass} z-10`}>
          <Page4 />
        </section>

        <section id="page5" ref={page5Ref} className={sectionClass}>
          <Page5 />
        </section>

        <section id="page6" ref={page6Ref} className={sectionClass}>
          <Page6 />
        </section>
      </main>

      <div className="right sm:z-50">
        <Right
          navbar={navbar}
          currentPage={currentPage}
          setNavbar={setNavbar}
          sections={SECTIONS}
          onNavigate={handleNavigation}
        />
      </div>

      <WebShooter enabled={webMode && !navbar} onToggle={toggleWeb} />

      <AnimatePresence>
        {navbar && (
          <OverlayNav
            onClose={() => setNavbar(false)}
            onNavigate={handleNavigation}
            activePage={currentPage}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
