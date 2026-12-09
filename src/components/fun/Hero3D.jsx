import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import HangingSpider from "./HangingSpider";

const canUse3D = () => {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 768px)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

// 3D web + spider mascot for the hero. The Three.js scene is code-split and only
// fetched after the page is idle, so it never slows down first paint.
const Hero3D = ({ active, onToggle, lightMode }) => {
  const [use3D] = useState(canUse3D);
  const [ready, setReady] = useState(false);
  const mountRef = useRef(null);
  const apiRef = useRef(null);
  const propsRef = useRef({ active, onToggle, lightMode });
  propsRef.current = { active, onToggle, lightMode };

  useEffect(() => {
    if (!use3D) return;
    let cancelled = false;
    const start = () =>
      import("./spiderScene").then(({ createSpiderScene }) => {
        if (cancelled || !mountRef.current) return;
        const { active: a, onToggle: t, lightMode: l } = propsRef.current;
        apiRef.current = createSpiderScene(mountRef.current, { active: a, onToggle: t, light: l });
        setReady(true);
      });
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 400);
    return () => {
      cancelled = true;
      window.cancelIdleCallback ? window.cancelIdleCallback(idle) : window.clearTimeout(idle);
      apiRef.current?.dispose();
      apiRef.current = null;
    };
  }, [use3D]);

  useEffect(() => apiRef.current?.setActive(active), [active, ready]);
  useEffect(() => apiRef.current?.setLight(lightMode), [lightMode, ready]);
  useEffect(() => apiRef.current?.setOnToggle(onToggle), [onToggle, ready]);

  if (!use3D) return <HangingSpider onClick={onToggle} active={active} />;

  return (
    <div
      ref={mountRef}
      aria-hidden
      className={`absolute inset-0 z-[1] transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
    />
  );
};

Hero3D.propTypes = {
  active: PropTypes.bool,
  onToggle: PropTypes.func.isRequired,
  lightMode: PropTypes.bool,
};

export default Hero3D;
