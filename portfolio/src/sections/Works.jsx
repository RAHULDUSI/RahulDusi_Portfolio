import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Works() {
  const projects = ["Travel Platform", "AI Engine", "Blockchain Wallet"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((p) => (p + 1) % projects.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="works" className="py-40 px-10">
      <h2 className="text-4xl text-center text-red-600 mb-20">My Works</h2>

      <div className="relative flex justify-center items-center h-[350px]">
        {projects.map((project, i) => {
          const position = (i - index + projects.length) % projects.length;
          const isCenter = position === 0;

          return (
            <motion.div
              key={i}
              animate={{
                scale: isCenter ? 1.2 : 0.8,
                opacity: isCenter ? 25 : 0.8,
                x: position === 1 ? -200 : position === 2 ? 200 : 0,
              }}
              className="absolute w-80 h-48 bg-black/80 rounded-3xl flex items-center justify-center"
            >
              {project}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}