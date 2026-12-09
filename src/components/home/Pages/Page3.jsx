import { motion } from "framer-motion";
import { Code2, LayoutTemplate, Server, Database, FlaskConical, Plug } from "lucide-react";
import { RevealOnScroll } from "../../utils/Reveal";
import { SectionHeader } from "../../utils/SectionHeader";
import { skillGroups } from "../../../data/portfolio";

const groupMeta = {
  languages: { Icon: Code2, accent: "from-blue-500 to-cyan-400", text: "text-blue-300 dark:text-blue-700" },
  frontend: { Icon: LayoutTemplate, accent: "from-purple-500 to-pink-400", text: "text-purple-300 dark:text-purple-700" },
  backend: { Icon: Server, accent: "from-emerald-500 to-teal-400", text: "text-emerald-300 dark:text-emerald-700" },
  databases: { Icon: Database, accent: "from-amber-500 to-orange-400", text: "text-amber-300 dark:text-amber-700" },
  testing: { Icon: FlaskConical, accent: "from-sky-500 to-indigo-400", text: "text-sky-300 dark:text-sky-700" },
  integration: { Icon: Plug, accent: "from-pink-500 to-rose-400", text: "text-pink-300 dark:text-pink-700" },
};

export default function SkillsSection() {
  return (
    <section className="py-24 min-h-screen flex flex-col justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <SectionHeader
          index="02"
          eyebrow="Skills"
          title="Technical toolkit"
          subtitle="The languages, frameworks, test tooling and platforms I use to ship, test and support production systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => {
            const { Icon, accent, text } = groupMeta[group.key] ?? groupMeta.languages;
            return (
              <RevealOnScroll key={group.key} delay={i * 0.08} className="h-full">
                <div className="spotlight group relative h-full rounded-2xl p-6 border border-white/10 dark:border-gray-900/10 bg-[#0F1624]/70 dark:bg-white/70 backdrop-blur-sm hover:border-white/20 dark:hover:border-gray-900/20 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div
                    className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent} opacity-60 group-hover:opacity-100 transition-opacity`}
                  />
                  <div className="flex items-center gap-3 mb-5">
                    <span className={`p-2 rounded-xl bg-white/5 dark:bg-gray-900/5 ${text}`}>
                      <Icon size={20} className="text-current" />
                    </span>
                    <h3 className="text-lg font-bold text-white dark:text-gray-900">
                      {group.title}
                    </h3>
                    <span className="ml-auto text-xs font-mono text-gray-500 dark:text-gray-600">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill, j) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ delay: 0.15 + j * 0.04, type: "spring", stiffness: 260, damping: 20 }}
                        whileHover={{ y: -3, scale: 1.05 }}
                        className="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/5 dark:bg-gray-900/5 border border-white/10 dark:border-gray-900/10 text-gray-200 dark:text-gray-800 hover:border-blue-400/50 dark:hover:border-blue-600/40 transition-colors cursor-default"
                      >
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
