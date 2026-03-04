import { motion, useScroll, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => setScrolled(latest > 50));
  }, [scrollY]);

  const links = ["about", "works", "contact"];

  return (
    <motion.nav
      animate={{ paddingTop: scrolled ? 12 : 24, paddingBottom: scrolled ? 12 : 24 }}
      className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-red-900/30"
    >
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <h1 className="font-bold tracking-widest text-red-600">RAHUL</h1>

        <div className="hidden md:flex gap-10 text-sm uppercase tracking-wider">
          {links.map((link) => (
            <a key={link} href={`#${link}`} className="hover:text-red-500 transition">
              {link}
            </a>
          ))}
        </div>

        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} className="text-red-500 text-2xl">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 bg-black/95 flex flex-col items-center justify-center space-y-8 text-xl"
          >
            {links.map((link) => (
              <a key={link} href={`#${link}`} onClick={() => setOpen(false)}>
                {link}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}