import { motion, useScroll, useTransform } from "framer-motion";
import WebOverlay from "../components/WebOverlay";

export default function Background({ children }) {
  const { scrollYProgress } = useScroll();

  const bg = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "linear-gradient(135deg, #000000 40%, #7f1d1d 100%)",
      "linear-gradient(135deg, #000000 30%, #991b1b 100%)",
      "linear-gradient(135deg, #000000 50%, #450a0a 100%)",
    ]
  );

  return (
    <motion.div
      style={{ background: bg }}
      className="min-h-screen text-white overflow-x-hidden relative"
    >
      <WebOverlay />
      {children}
    </motion.div>
  );
}