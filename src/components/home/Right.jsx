import "./home.css";
import { Menu, X, Github, Linkedin } from "lucide-react";
import { MagneticButton } from "../utils/MagneticButton";
import PropTypes from "prop-types";
import { profile } from "../../data/portfolio";

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socials = [
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: Linkedin },
  { label: "X / Twitter", href: profile.socials.x, Icon: XIcon },
  { label: "GitHub", href: profile.socials.github, Icon: Github },
];

const Right = ({ navbar, setNavbar, currentPage, sections = [], onNavigate }) => {
  return (
    <div className="flex right sm:py-10 flex-col h-screen items-center justify-between fixed text-gray-400 dark:text-gray-800">
      <div className="mt-4 sm:mt-0 z-[1001] relative">
        <MagneticButton>
          <button
            type="button"
            onClick={() => setNavbar(!navbar)}
            aria-label={navbar ? "Close menu" : "Open menu"}
            aria-expanded={navbar}
            className="p-2 rounded-full bg-[#0a192f]/60 sm:bg-transparent dark:bg-transparent backdrop-blur text-gray-200 dark:text-gray-900 hover:text-white dark:hover:text-black transition-colors"
          >
            {navbar ? <X size={30} className="text-current" /> : <Menu size={30} className="text-current" />}
          </button>
        </MagneticButton>
      </div>

      <div className="hidden sm:flex flex-col items-center gap-10">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-current whitespace-nowrap [writing-mode:vertical-rl]">
          {currentPage}
        </span>
        {sections.length > 0 && (
          <nav aria-label="Section navigation" className="flex flex-col gap-3 mt-6">
            {sections.map((s) => {
              const active = s.name === currentPage;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onNavigate?.(s.id)}
                  aria-label={`Go to ${s.name}`}
                  aria-current={active ? "true" : undefined}
                  title={s.name}
                  className="group p-1 bg-transparent"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      active
                        ? "w-2 h-5 bg-blue-400 dark:bg-blue-700"
                        : "w-2 h-2 bg-gray-600 dark:bg-gray-400 group-hover:bg-gray-300 dark:group-hover:bg-gray-700"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        )}
      </div>

      <ul className="hidden sm:flex flex-col gap-4 socials">
        {socials.map(({ label, href, Icon }) => (
          <li key={label}>
            <MagneticButton>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={href}
                aria-label={label}
                title={label}
                className="block p-1 text-current hover:text-white dark:hover:text-black transition-colors"
              >
                <Icon size={20} className="text-current" />
              </a>
            </MagneticButton>
          </li>
        ))}
      </ul>
    </div>
  );
};

Right.propTypes = {
  navbar: PropTypes.bool.isRequired,
  setNavbar: PropTypes.func.isRequired,
  currentPage: PropTypes.string,
  sections: PropTypes.arrayOf(
    PropTypes.shape({ id: PropTypes.string.isRequired, name: PropTypes.string.isRequired }),
  ),
  onNavigate: PropTypes.func,
};

export default Right;
