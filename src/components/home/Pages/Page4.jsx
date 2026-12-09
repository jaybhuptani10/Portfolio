import { useRef } from "react";
import PropTypes from "prop-types";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { RevealOnScroll } from "../../utils/Reveal";
import { SectionHeader } from "../../utils/SectionHeader";
import { experiences, earlierExperience } from "../../../data/portfolio";

// Wrap numeric impact figures (10+, 99%, 200,000+, 30% ...) in an accent colour.
const METRIC = /(\d[\d,.]*\+?%?)/g;
const Highlight = ({ text }) => {
  const parts = text.split(METRIC);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="font-semibold text-blue-300 dark:text-blue-700">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
};
Highlight.propTypes = { text: PropTypes.string.isRequired };

const Page4 = () => {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className="min-h-screen py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Experience"
          title="Where I've worked"
          subtitle="From satellite data at ISRO to enterprise API integrations: building, shipping and supporting software that people rely on."
        />

        <ol ref={listRef} className="relative">
          {/* Timeline rail */}
          <div
            aria-hidden
            className="absolute left-[11px] md:left-[180px] top-2 bottom-2 w-px bg-white/10 dark:bg-gray-900/10"
          />
          <motion.div
            aria-hidden
            style={{ scaleY: fill }}
            className="absolute left-[11px] md:left-[180px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-blue-400 via-purple-500 to-pink-500 shadow-[0_0_10px_rgba(96,165,250,0.7)]"
          />

          {experiences.map((exp, index) => (
            <li key={exp.company} className="relative pl-10 md:pl-0 mb-10 last:mb-0">
              <RevealOnScroll delay={index * 0.05}>
                <div className="md:grid md:grid-cols-[180px_1fr] md:gap-10">
                  {/* Date column (desktop) */}
                  <div className="hidden md:block pt-6 pr-6 text-right">
                    {exp.duration.split(" · ").map((d) => (
                      <p
                        key={d}
                        className="text-sm font-mono text-gray-400 dark:text-gray-600 leading-6 whitespace-nowrap"
                      >
                        {d}
                      </p>
                    ))}
                  </div>

                  {/* Dot */}
                  <span
                    aria-hidden
                    className={`absolute left-[5px] md:left-[174px] top-7 w-[13px] h-[13px] rounded-full border-2 ${
                      exp.current
                        ? "bg-emerald-400 border-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.8)]"
                        : "bg-[#0a192f] dark:bg-[#F1DEDC] border-blue-400"
                    }`}
                  />

                  {/* Card */}
                  <article className="spotlight group rounded-2xl p-6 md:p-7 border border-white/10 dark:border-gray-900/10 bg-[#0F1624]/70 dark:bg-white/70 backdrop-blur-sm hover:border-blue-400/30 dark:hover:border-blue-600/30 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                      <h3 className="text-xl md:text-2xl font-bold text-white dark:text-gray-900">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-400/10 text-emerald-300 dark:text-emerald-700 border border-emerald-400/20">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-base font-semibold text-blue-300 dark:text-blue-700">
                      {exp.company}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 mb-5 text-sm text-gray-400 dark:text-gray-600">
                      <span className="md:hidden font-mono">{exp.duration.replace(" · ", ", ")}</span>
                      {exp.focus && (
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase size={14} className="text-current" /> {exp.focus}
                        </span>
                      )}
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} className="text-current" /> {exp.location}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-3">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-gray-300 dark:text-gray-800 leading-relaxed">
                          <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                          <span>
                            <Highlight text={h} />
                          </span>
                        </li>
                      ))}
                    </ul>

                    {exp.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-5">
                        {exp.tags.map((t) => (
                          <span
                            key={t}
                            className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 dark:bg-gray-900/5 border border-white/10 dark:border-gray-900/10 text-gray-300 dark:text-gray-700"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                </div>
              </RevealOnScroll>
            </li>
          ))}
        </ol>

        {/* Earlier roles */}
        {earlierExperience.length > 0 && (
          <RevealOnScroll delay={0.1}>
            <div className="mt-16 md:ml-[220px]">
              <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-[0.2em] mb-4">
                Earlier
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {earlierExperience.map((e) => (
                  <div
                    key={e.company}
                    className="rounded-xl p-5 border border-white/10 dark:border-gray-900/10 bg-white/[0.03] dark:bg-white/50"
                  >
                    <p className="font-semibold text-white dark:text-gray-900">{e.role}</p>
                    <p className="text-sm text-blue-300 dark:text-blue-700">{e.company}</p>
                    <p className="text-xs font-mono text-gray-500 dark:text-gray-600 mt-1 mb-3">
                      {e.duration}
                    </p>
                    <p className="text-sm text-gray-400 dark:text-gray-700 leading-relaxed">
                      {e.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
};

export default Page4;
