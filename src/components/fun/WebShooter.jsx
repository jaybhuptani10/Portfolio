import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PropTypes from "prop-types";

// Original web-splat artwork: 8 radial spokes + 4 rings of curved threads.
const SPOKES = 8;
const RINGS = [0.28, 0.5, 0.72, 0.95];
const webPath = (() => {
  const r = 50;
  const pts = (k) =>
    Array.from({ length: SPOKES }, (_, i) => {
      const a = (i / SPOKES) * Math.PI * 2 + (k % 2 ? 0.08 : 0);
      return [50 + Math.cos(a) * r * RINGS[k], 50 + Math.sin(a) * r * RINGS[k]];
    });
  let d = "";
  for (let i = 0; i < SPOKES; i++) {
    const a = (i / SPOKES) * Math.PI * 2;
    d += `M50 50 L${50 + Math.cos(a) * r} ${50 + Math.sin(a) * r} `;
  }
  RINGS.forEach((_, k) => {
    const p = pts(k);
    d += `M${p[0][0]} ${p[0][1]} `;
    for (let i = 1; i <= SPOKES; i++) {
      const [x, y] = p[i % SPOKES];
      const [px, py] = p[i - 1];
      // sag each thread slightly toward the centre
      const cx = (x + px) / 2 + (50 - (x + px) / 2) * 0.18;
      const cy = (y + py) / 2 + (50 - (y + py) / 2) * 0.18;
      d += `Q${cx} ${cy} ${x} ${y} `;
    }
  });
  return d;
})();

const INTERACTIVE = "a, button, input, textarea, select, [role='switch'], [role='button']";
let nextId = 0;

const WebShooter = ({ enabled, onToggle }) => {
  const [shots, setShots] = useState([]);
  const [count, setCount] = useState(0);
  const timers = useRef([]);

  const shoot = useCallback((x, y) => {
    const id = nextId++;
    const size = 90 + Math.random() * 70;
    const rot = Math.random() * 360;
    setShots((s) => [...s.slice(-11), { id, x, y, size, rot, ox: window.innerWidth / 2, oy: window.innerHeight + 10 }]);
    setCount((c) => c + 1);
    window.dispatchEvent(new CustomEvent("web:shot", { detail: { x, y } }));
    timers.current.push(setTimeout(() => setShots((s) => s.filter((w) => w.id !== id)), 2600));
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Click to shoot (while enabled), W to toggle anywhere
  useEffect(() => {
    const onClick = (e) => {
      if (!enabled || e.button !== 0 || e.target.closest?.(INTERACTIVE)) return;
      shoot(e.clientX, e.clientY);
    };
    const onKey = (e) => {
      if (e.key.toLowerCase() !== "w" || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest?.("input, textarea, [contenteditable='true']")) return;
      onToggle();
    };
    window.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [enabled, shoot, onToggle]);

  useEffect(() => {
    document.documentElement.classList.toggle("web-mode", enabled);
    if (!enabled) setCount(0);
  }, [enabled]);

  return (
    <>
      {/* Strands + splats */}
      <svg className="fixed inset-0 w-full h-full pointer-events-none z-[150]" aria-hidden>
        <AnimatePresence>
          {shots.map((w) => (
            <motion.line
              key={`l${w.id}`}
              x1={w.ox}
              y1={w.oy}
              x2={w.x}
              y2={w.y}
              className="stroke-white/85 dark:stroke-indigo-700/80"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: [1, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ pathLength: { duration: 0.18, ease: "easeOut" }, opacity: { duration: 0.9, times: [0, 0.5, 1] } }}
            />
          ))}
        </AnimatePresence>
      </svg>
      <div className="fixed inset-0 pointer-events-none z-[151]" aria-hidden>
        <AnimatePresence>
          {shots.map((w) => (
            <motion.svg
              key={`w${w.id}`}
              viewBox="0 0 100 100"
              width={w.size}
              height={w.size}
              className="absolute text-white dark:text-indigo-700 drop-shadow-[0_0_6px_rgba(147,197,253,0.6)] dark:drop-shadow-none"
              style={{ left: w.x - w.size / 2, top: w.y - w.size / 2, rotate: w.rot }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.6 } }}
              transition={{ delay: 0.16, type: "spring", stiffness: 400, damping: 18 }}
            >
              <path d={webPath} fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
            </motion.svg>
          ))}
        </AnimatePresence>
      </div>

      {/* Status pill */}
      <AnimatePresence>
        {enabled && (
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[160] flex items-center gap-3 px-4 py-2 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs md:text-sm text-gray-200 shadow-xl"
            role="status"
          >
            <span className="font-semibold text-white">🕸️ Web-shooter on</span>
            <span className="hidden sm:inline text-gray-400">Click anywhere · webs: {count}</span>
            <button
              type="button"
              onClick={onToggle}
              className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold"
            >
              Stop (W)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

WebShooter.propTypes = {
  enabled: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
};

export default WebShooter;
