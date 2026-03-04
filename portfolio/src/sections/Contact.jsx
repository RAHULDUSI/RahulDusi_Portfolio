import { motion } from "framer-motion";
import { Phone, Mail, Linkedin, Github } from "lucide-react";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="py-40 px-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center relative"
    >
      {/* CINEMATIC RED GLOW BACKDROP */}
      <div className="absolute inset-0 -z-10 flex justify-center">
        <div className="w-[600px] h-[600px] bg-red-600/20 blur-[180px] rounded-full" />
      </div>

      {/* LEFT SIDE */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-5xl md:text-6xl font-bold leading-tight">
          Let’s Build Something
          <br />
          <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-300 bg-clip-text text-transparent">
            Impactful Together.
          </span>
        </h2>

        <p className="mt-8 text-gray-400 text-lg max-w-lg">
          Open to collaborations, freelance projects, technical roles,
          and strategic partnerships.
        </p>

        <motion.a
          href="/Rahul_Resume.pdf"
          download
          whileHover={{ scale: 1.08, boxShadow: "0px 0px 40px rgba(220,38,38,0.6)" }}
          whileTap={{ scale: 0.95 }}
          className="inline-block mt-10 px-8 py-4 rounded-xl border border-red-600 text-red-400 hover:bg-red-600 hover:text-black transition-all duration-300"
        >
          Download Resume
        </motion.a>
      </motion.div>

      {/* RIGHT SIDE CONTACT CARD */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-12 shadow-[0_30px_80px_rgba(0,0,0,0.6)] hover:shadow-[0_0_60px_rgba(220,38,38,0.4)] transition-all duration-500"
      >
        <div className="space-y-10">
          {[
            {
              icon: <Phone className="text-red-500" size={22} />,
              title: "Phone",
              value: "+91 7032434897",
              link: "tel:+917032434897",
            },
            {
              icon: <Mail className="text-red-500" size={22} />,
              title: "Email",
              value: "rahul232008@gmail.com",
              link: "mailto:rahul232008@gmail.com",
            },
            {
              icon: <Linkedin className="text-red-500" size={22} />,
              title: "LinkedIn",
              value: "linkedin.com/in/rahul-dusi",
              link: "https://www.linkedin.com/in/rahul-dusi-23b5bb244/",
            },
            {
              icon: <Github className="text-red-500" size={22} />,
              title: "GitHub",
              value: "github.com/RAHULDUSI",
              link: "https://github.com/RAHULDUSI",
            },
          ].map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target={item.link.startsWith("http") ? "_blank" : undefined}
              rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ x: 10 }}
              className="flex items-start gap-6 group transition-all duration-300 break-words"
            >
              <div className="p-3 rounded-xl bg-red-600/10 border border-red-600/20 group-hover:bg-red-600 group-hover:text-black transition-all duration-300">
                {item.icon}
              </div>
              <div>
                <p className="text-sm text-gray-400">{item.title}</p>
                <p className="text-lg text-white group-hover:text-red-400 transition">
                  {item.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
