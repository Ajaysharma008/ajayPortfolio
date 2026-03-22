import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUp,
  Send,
} from "lucide-react";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#020617] overflow-hidden">

      {/* 🌊 Wave */}
      <div className="absolute -top-1 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[70px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39 56.44c58-10.79 114.16-30.13 172-41.86 82.39-16.72 168.19-17.73 250.45-.39C823.78 31 906.67 72 985.66 92.83c70.05 18.48 146.53 26.09 214.34 3V0H0v27.35a600.21 600.21 0 00321.39 29.09z"
            className="fill-sky-400/20"
          ></path>
        </svg>
      </div>

      {/* ✨ Particles */}
      {[...Array(8)].map((_, i) => (
        <span
          key={i}
          className="absolute w-2 h-2 bg-sky-400 rounded-full opacity-40 animate-float"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.4}s`,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 pt-14 pb-10 relative z-10">

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-gray-200">
              Ajay
              <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                Dev
              </span>
            </h2>

            <p className="text-gray-400 mt-3">
              Building scalable web apps with clean UI & smooth UX 🚀
            </p>

            <div className="flex gap-4 mt-4">
              {[Github, Linkedin, Mail].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.15 }}
                  className="p-3 rounded-xl bg-gray-800 text-gray-300"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-200">Quick Links</h3>

            <ul className="space-y-2 text-gray-400">
              {["home", "about", "skills", "projects", "contact"].map(
                (item, i) => (
                  <li key={i}>
                    <button
                      onClick={() => scrollTo(item)}
                      className="hover:text-sky-400 transition capitalize"
                    >
                      {item}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* GitHub */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-200">GitHub Stats</h3>

            <img
              src="https://github-readme-stats.vercel.app/api?username=Ajaysharma008&show_icons=true&theme=tokyonight"
              alt="github stats"
              className="rounded-lg"
            />
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-200">Newsletter</h3>

            <p className="text-gray-400 mb-4">
              Subscribe for updates & new projects.
            </p>

            <div className="flex items-center bg-gray-800 rounded-lg overflow-hidden">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-transparent outline-none text-gray-200"
              />

              <button className="px-4 py-2 bg-gradient-to-r from-sky-400 to-cyan-300 text-black">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 h-[1px] bg-gray-700"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-6 gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} AjayDev. All rights reserved.
          </p>

          <button
            onClick={scrollTop}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-400 to-cyan-300 text-black"
          >
            <ArrowUp size={16} />
            Top
          </button>
        </div>

      </div>
    </footer>
  );
}