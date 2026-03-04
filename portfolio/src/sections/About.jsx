import { motion } from "framer-motion";
import { Code, Database, Cpu, Server } from "lucide-react";

export default function About() {
  const techGroups = [
    { title: "Frontend", icon: <Code />, tech: ["React", "Next.js"] },
    { title: "Backend", icon: <Database />, tech: ["Node.js"] },
    { title: "AI / ML", icon: <Cpu />, tech: ["Python"] },
    { title: "System Design", icon: <Server />, tech: ["Docker"] },
  ];

  return (
    <section id="about" className="py-32 px-10">
      <h2 className="text-4xl text-center text-red-600 mb-16">Technologies</h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {techGroups.map((group, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-black/60 p-6 rounded-3xl border border-red-900/40"
          >
            <div className="flex items-center gap-3 text-red-500">
              {group.icon}
              <h3>{group.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}