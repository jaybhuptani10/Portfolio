import {
  GraduationCap,
  MapPin,
  Mail,
  CircuitBoard,
  Gamepad2,
  Clapperboard,
  Brain,
  Briefcase,
  Globe2,
} from "lucide-react";
import PropTypes from "prop-types";
import { RevealOnScroll } from "../../utils/Reveal";
import { SectionHeader } from "../../utils/SectionHeader";
import { profile, education, experiences } from "../../../data/portfolio";

const interests = [
  { label: "AI Research", Icon: Brain, tone: "blue" },
  { label: "Gaming", Icon: Gamepad2, tone: "purple" },
  { label: "Movies", Icon: Clapperboard, tone: "pink" },
  { label: "IoT Tinkering", Icon: CircuitBoard, tone: "emerald" },
];

const toneClasses = {
  blue: "bg-blue-500/10 text-blue-300 border-blue-500/20 dark:text-blue-800 dark:border-blue-300",
  purple:
    "bg-purple-500/10 text-purple-300 border-purple-500/20 dark:text-purple-800 dark:border-purple-300",
  pink: "bg-pink-500/10 text-pink-300 border-pink-500/20 dark:text-pink-800 dark:border-pink-300",
  emerald:
    "bg-emerald-500/10 text-emerald-300 border-emerald-500/20 dark:text-emerald-800 dark:border-emerald-300",
};

const cardBase =
  "rounded-3xl border border-white/10 dark:border-gray-900/10 bg-[#0F1624]/70 dark:bg-white/70 backdrop-blur-md shadow-xl";

const Strong = ({ children }) => (
  <strong className="font-semibold text-white dark:text-gray-900">{children}</strong>
);

Strong.propTypes = { children: PropTypes.node };

const Page2 = () => {
  const current = experiences.find((e) => e.current);

  return (
    <section className="w-full min-h-screen py-24 flex justify-center items-center">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader index="01" eyebrow="About" title="A bit about me" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Bio */}
          <div className="lg:col-span-7">
            <RevealOnScroll delay={0.1} className="h-full">
              <div className={`${cardBase} p-8 md:p-10 h-full`}>
                <div className="space-y-5 text-gray-300 dark:text-gray-800 leading-relaxed text-base md:text-lg">
                  <p>
                    I&apos;m a <Strong>Full Stack Engineer</Strong> with a B.Tech in Computer
                    Science & Engineering (2026). I build production web and mobile products with
                    React, Node.js, Python and AWS, and I care most about{" "}
                    <Strong>reliable backends</Strong> and a <Strong>clean developer experience</Strong>.
                  </p>
                  <p>
                    Right now I work on <Strong>API & SDK integrations</Strong> at Eurusys in the UAE,
                    tracing auth flows and request/response failures to root cause for enterprise
                    clients, and I built the internal docs portal (Next.js, Fastify, PostgreSQL) that
                    50+ clients now onboard with. Before that I built a
                    WebGIS platform at <Strong>ISRO&apos;s Space Applications Centre</Strong> rendering
                    200K+ geospatial points, and shipped enterprise MERN apps on AWS.
                  </p>
                  <p>
                    I write <Strong>Selenium and Playwright</Strong> tests that run in GitHub
                    Actions and Jenkins. Outside of product work I&apos;m the{" "}
                    <Strong>first author of an IEEE paper</Strong> on NLP matchmaking, won Code
                    Unnati 3.0 against 700+ teams with an IoT health monitor, and led workshops for
                    300+ students as GeeksforGeeks Campus Mantri.
                  </p>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10 dark:border-gray-900/10">
                  <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-[0.2em] mb-4">
                    Interests
                  </h3>
                  <ul className="flex flex-wrap gap-3">
                    {interests.map(({ label, Icon, tone }) => (
                      <li
                        key={label}
                        className={`px-4 py-2 rounded-full text-sm font-medium border flex items-center gap-2 ${toneClasses[tone]}`}
                      >
                        <Icon size={16} className="text-current" /> {label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Side cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {current && (
              <RevealOnScroll delay={0.2}>
                <div className={`${cardBase} p-6 relative overflow-hidden`}>
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-300 dark:text-emerald-700">
                      <Briefcase size={22} className="text-current" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-300 dark:text-emerald-700">
                      Currently
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-white dark:text-gray-900">
                    {current.role}
                  </p>
                  <p className="text-sm text-gray-400 dark:text-gray-700 mt-1">
                    {current.company} · {current.location}
                  </p>
                </div>
              </RevealOnScroll>
            )}

            <RevealOnScroll delay={0.3}>
              <div className={`${cardBase} p-6`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-blue-500/15 text-blue-300 dark:text-blue-700">
                    <GraduationCap size={22} className="text-current" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-300 dark:text-blue-700">
                    Education
                  </span>
                </div>
                <p className="text-lg font-semibold text-white dark:text-gray-900">
                  {education.degree}
                </p>
                <p className="text-sm text-gray-400 dark:text-gray-700 mt-1">{education.school}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 dark:bg-gray-900/5 border border-white/10 dark:border-gray-900/10 text-gray-300 dark:text-gray-800">
                    {education.years}
                  </span>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 dark:text-blue-800">
                    CGPA {education.cgpa}
                  </span>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.4}>
              <div className={`${cardBase} p-6 space-y-4`}>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 group"
                >
                  <span className="w-10 h-10 rounded-full bg-white/5 dark:bg-gray-900/5 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-purple-300 dark:text-purple-700" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-gray-500 dark:text-gray-600">Email</span>
                    <span className="block text-sm md:text-base text-gray-200 dark:text-gray-900 group-hover:text-purple-300 dark:group-hover:text-purple-700 transition-colors truncate">
                      {profile.email}
                    </span>
                  </span>
                </a>
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-white/5 dark:bg-gray-900/5 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-purple-300 dark:text-purple-700" />
                  </span>
                  <span>
                    <span className="block text-xs text-gray-500 dark:text-gray-600">Based in</span>
                    <span className="block text-sm md:text-base text-gray-200 dark:text-gray-900">
                      {profile.location}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-white/5 dark:bg-gray-900/5 flex items-center justify-center flex-shrink-0">
                    <Globe2 size={18} className="text-purple-300 dark:text-purple-700" />
                  </span>
                  <span>
                    <span className="block text-xs text-gray-500 dark:text-gray-600">Availability</span>
                    <span className="block text-sm md:text-base text-gray-200 dark:text-gray-900">
                      {profile.availability}
                    </span>
                  </span>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page2;
