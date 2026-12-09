import { ExternalLink, Github, ArrowUpRight, Award } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import PropTypes from "prop-types";

const Card = ({ project, compact = false }) => {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 20 });
  const sy = useSpring(my, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], ["-5deg", "5deg"]);
  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };
  const stackItems = project.Stack ? project.Stack.split(",").map((s) => s.trim()) : [];

  if (compact) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="spotlight group flex gap-4 items-center h-full rounded-xl p-3 border border-white/10 dark:border-gray-900/10 bg-white/[0.03] dark:bg-white/60 hover:border-blue-400/40 dark:hover:border-blue-600/40 hover:bg-white/[0.06] transition-all"
      >
        <img
          src={project.Img}
          alt=""
          loading="lazy"
          className="w-20 h-14 rounded-lg object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
        />
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-gray-100 dark:text-gray-900 truncate group-hover:text-blue-300 dark:group-hover:text-blue-700 transition-colors">
            {project.Title}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-600 truncate">{project.Stack}</p>
        </div>
        <ArrowUpRight
          size={18}
          className="text-gray-500 group-hover:text-blue-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
        />
      </a>
    );
  }

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="spotlight group relative flex flex-col h-full rounded-2xl overflow-hidden border border-white/10 dark:border-gray-900/10 bg-[#0F1624]/80 dark:bg-white/80 hover:border-blue-400/30 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={project.Img}
          alt={`${project.Title} screenshot`}
          loading="lazy"
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1624] via-[#0F1624]/10 to-transparent dark:from-white/90 dark:via-transparent" />
        {project.badge && (
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-amber-300 border border-amber-300/30">
            <Award size={14} className="text-current" /> {project.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-6 md:p-7 -mt-6 relative">
        <h3 className="text-xl md:text-2xl font-bold text-white dark:text-gray-900 group-hover:text-blue-300 dark:group-hover:text-blue-700 transition-colors">
          {project.Title}
        </h3>
        {project.tagline && (
          <p className="text-sm text-blue-300/80 dark:text-blue-700 font-medium mt-1">
            {project.tagline}
          </p>
        )}

        {project.highlights ? (
          <ul className="mt-4 space-y-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-sm text-gray-300 dark:text-gray-800 leading-relaxed">
                <span className="mt-2 w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-gray-400 dark:text-gray-700 leading-relaxed">
            {project.Description}
          </p>
        )}

        <div className="mt-auto pt-6">
          <ul className="flex flex-wrap gap-2 mb-5" aria-label="Tech stack">
            {stackItems.map((tech) => (
              <li
                key={tech}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-blue-500/10 text-blue-200 dark:text-blue-800 border border-blue-500/20 dark:border-blue-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-300 dark:text-blue-700 hover:text-blue-200 dark:hover:text-blue-900 transition-colors"
              >
                <ExternalLink size={16} className="text-current" /> Live demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-300 dark:text-gray-700 hover:text-white dark:hover:text-gray-900 transition-colors"
              >
                <Github size={16} className="text-current" /> Code
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

Card.propTypes = {
  compact: PropTypes.bool,
  project: PropTypes.shape({
    Stack: PropTypes.string,
    Img: PropTypes.string,
    Title: PropTypes.string,
    tagline: PropTypes.string,
    badge: PropTypes.string,
    highlights: PropTypes.arrayOf(PropTypes.string),
    github: PropTypes.string,
    link: PropTypes.string,
    Description: PropTypes.string,
  }).isRequired,
};

export default Card;
