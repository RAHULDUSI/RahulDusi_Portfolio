import { motion } from "framer-motion";

export default function SpiderScrollTop() {
  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full bg-black border-2 border-red-600 flex items-center justify-center shadow-[0_0_25px_rgba(220,38,38,0.6)]"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="red" strokeWidth="2" className="w-8 h-8">
        <circle cx="12" cy="12" r="4" />
      </svg>
    </motion.button>
  );
}