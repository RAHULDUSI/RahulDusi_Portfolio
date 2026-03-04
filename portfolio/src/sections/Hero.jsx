import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      id="home"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="min-h-screen flex flex-col items-center justify-center text-center pt-32"
    >
      <h1 className="text-6xl font-bold">
        Hi, I'm <span className="text-red-600">Rahul</span>
      </h1>
      <p className="mt-6 text-gray-400">Precision. Power. Performance.</p>
    </motion.section>
  );
}