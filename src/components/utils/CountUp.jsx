import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import PropTypes from "prop-types";

// Counts the leading number of `value` up from 0 when scrolled into view.
// "50+" -> 0..50 then "+", "200K+" -> 0..200 then "K+". Non-numeric values render as-is.
export const CountUp = ({ value, duration = 1.6 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const match = /^(\D*)(\d+)(.*)$/.exec(value);
  const [n, setN] = useState(match && !reduce ? 0 : null);

  useEffect(() => {
    if (!match || reduce || !inView) return;
    const controls = animate(0, Number(match[2]), {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value, duration]);

  if (!match || n === null) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref} className="tabular-nums">
      {match[1]}
      {n}
      {match[3]}
    </span>
  );
};

CountUp.propTypes = {
  value: PropTypes.string.isRequired,
  duration: PropTypes.number,
};

export default CountUp;
