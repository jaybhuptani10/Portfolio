import "./home.css";
import { motion } from "framer-motion";
import { Home as HomeIcon } from "lucide-react";
import PropTypes from "prop-types";
import { profile } from "../../data/portfolio";

const Left = ({ onNavigate }) => {
  return (
    <div className="flex left sm:py-10 flex-col items-center justify-between fixed text-gray-400 dark:text-gray-800">
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => (onNavigate ? onNavigate("page1") : window.scrollTo({ top: 0, behavior: "smooth" }))}
        className="mt-4 sm:mt-0 p-2 rounded-full bg-[#0a192f]/60 sm:bg-transparent dark:bg-transparent backdrop-blur sm:backdrop-blur-none text-gray-200 sm:text-current hover:text-white dark:hover:text-black hover:bg-white/5 dark:hover:bg-black/5 transition-colors"
      >
        <HomeIcon size={24} className="text-current" />
      </button>

      <span className="hidden sm:block select-none text-sm font-medium tracking-[0.35em] uppercase text-current [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
        Jay Bhuptani
      </span>

      <motion.a
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ ease: "easeOut", duration: 1.2, delay: 0.5 }}
        href={profile.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="Resume hidden sm:block text-xs font-semibold tracking-[0.3em] uppercase text-current hover:text-blue-300 dark:hover:text-blue-700 transition-colors [writing-mode:vertical-rl] rotate-180"
      >
        Résumé ↗
      </motion.a>
    </div>
  );
};

Left.propTypes = {
  onNavigate: PropTypes.func,
};

export default Left;
