import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { RevealOnScroll } from "./Reveal";

// Consistent heading block used by every section: "01 / About" eyebrow,
// gradient title and an optional subtitle.
export const SectionHeader = ({ index, eyebrow, title, subtitle, align = "center" }) => {
  const alignment = align === "left" ? "text-left items-start" : "text-center items-center";

  return (
    <div className={`flex flex-col ${alignment} mb-14 md:mb-16`}>
      <RevealOnScroll>
        <span className="inline-flex items-center gap-3 font-mono text-xs md:text-sm uppercase tracking-[0.3em] text-blue-300/80 dark:text-blue-700 mb-4">
          <span className="text-blue-400 dark:text-blue-600">{index}</span>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-px w-8 origin-left bg-blue-400/50 dark:bg-blue-600/50"
          />
          {eyebrow}
        </span>
      </RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white via-blue-100 to-blue-400 dark:from-gray-900 dark:via-gray-800 dark:to-blue-700 bg-clip-text text-transparent pb-1">
          {title}
        </h2>
      </RevealOnScroll>
      {subtitle && (
        <RevealOnScroll delay={0.2}>
          <p
            className={`mt-5 text-gray-400 dark:text-gray-700 text-base md:text-lg max-w-2xl leading-relaxed ${
              align === "left" ? "" : "mx-auto"
            }`}
          >
            {subtitle}
          </p>
        </RevealOnScroll>
      )}
    </div>
  );
};

SectionHeader.propTypes = {
  index: PropTypes.string.isRequired,
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(["left", "center"]),
};

export default SectionHeader;
