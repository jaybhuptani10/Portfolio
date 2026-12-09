import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import PropTypes from "prop-types";

// A small original spider dangling on a thread.
// Hover: it scurries up. Click: it drops back down. Clicking it also toggles web-shooter mode.
const Spider = () => (
  <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden>
    <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none">
      {/* legs: 4 per side */}
      <path d="M26 30 Q16 22 10 26" />
      <path d="M26 33 Q14 30 8 36" />
      <path d="M26 36 Q15 40 10 47" />
      <path d="M27 39 Q20 48 16 55" />
      <path d="M38 30 Q48 22 54 26" />
      <path d="M38 33 Q50 30 56 36" />
      <path d="M38 36 Q49 40 54 47" />
      <path d="M37 39 Q44 48 48 55" />
    </g>
    <ellipse cx="32" cy="40" rx="8.5" ry="10" fill="currentColor" />
    <circle cx="32" cy="27" r="6.5" fill="currentColor" />
    <circle cx="29.5" cy="26" r="1.6" fill="#fff" />
    <circle cx="34.5" cy="26" r="1.6" fill="#fff" />
    <circle cx="29.8" cy="26.3" r="0.7" fill="#111" />
    <circle cx="34.8" cy="26.3" r="0.7" fill="#111" />
  </svg>
);

const HangingSpider = ({ onClick, active }) => {
  const reduce = useReducedMotion();
  const [up, setUp] = useState(false);
  const drop = up ? 40 : 150;

  return (
    <div className="absolute top-0 left-[12%] md:left-[18%] z-10 hidden sm:block">
      <motion.button
        type="button"
        onMouseEnter={() => setUp(true)}
        onMouseLeave={() => setTimeout(() => setUp(false), 900)}
        onClick={onClick}
        aria-label={active ? "Turn off web-shooter mode" : "Turn on web-shooter mode"}
        title={active ? "Web-shooter on (W)" : "Psst… click me (or press W)"}
        className="relative flex flex-col items-center bg-transparent p-0 group"
        animate={reduce ? undefined : { rotate: [-4, 4, -4] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "top center" }}
      >
        <motion.span
          className="w-px bg-gradient-to-b from-white/10 via-white/50 to-white/70 dark:from-gray-900/10 dark:to-gray-900/60"
          animate={{ height: drop }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
        />
        <motion.span
          className={`-mt-1 transition-colors ${
            active ? "text-red-500" : "text-gray-300 dark:text-gray-900 group-hover:text-white dark:group-hover:text-black"
          }`}
          animate={reduce ? undefined : { y: [0, 3, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Spider />
        </motion.span>
        <span className="mt-1 text-[10px] font-mono uppercase tracking-widest text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {active ? "press W to stop" : "click me"}
        </span>
      </motion.button>
    </div>
  );
};

HangingSpider.propTypes = {
  onClick: PropTypes.func.isRequired,
  active: PropTypes.bool,
};

export default HangingSpider;
