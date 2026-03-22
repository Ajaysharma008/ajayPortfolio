import { useState } from "react";
import { motion } from "framer-motion";

/* ===== Skills Data ===== */
const skills = [
  { name: "Java (17)", level: 90, category: "Languages", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "JavaScript", level: 85, category: "Languages", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Python", level: 80, category: "Languages", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },

  { name: "HTML5", level: 90, category: "Web", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", level: 85, category: "Web", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "TailwindCSS", level: 88, category: "Web", img: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" },
  { name: "React", level: 90, category: "Web", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Spring", level: 80, category: "Web", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },

  { name: "MySQL", level: 85, category: "Database", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "MongoDB", level: 75, category: "Database", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },

  { name: "Git", level: 90, category: "Tools", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub", level: 90, category: "Tools", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Power BI", level: 80, category: "Tools", img: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png" },
];

const filters = ["All", "Languages", "Web", "Database", "Tools"];

export default function Skills() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="relative py-24 bg-[#020617] overflow-hidden">

      {/* ===== Gradient Glow ===== */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-cyan-400/10 blur-3xl"></div>

      {/* ===== GRID BACKGROUND ===== */}
      <div className="absolute inset-0 opacity-[0.05]">
        <div className="w-full h-full bg-[linear-gradient(#38bdf8_1px,transparent_1px),linear-gradient(to_right,#38bdf8_1px,transparent_1px)] bg-[size:60px_60px] animate-[gridMove_25s_linear_infinite]" />
      </div>

      {/* ===== MOVING PARTICLES ===== */}
      {[...Array(10)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-2 h-2 bg-sky-400 rounded-full"
          initial={{
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            opacity: 0.3,
          }}
          animate={{
            x: [
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
            ],
            y: [
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
            ],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{
            duration: 12 + i,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-200">
            Technical  <span className="text-sky-400">Expertise</span>
          </h2>
          <p className="text-gray-400 mt-3">
            Technologies I use to build scalable & modern apps
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center flex-wrap gap-3 mb-10">
          {filters.map((f, i) => (
            <button
              key={i}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                active === f
                  ? "bg-gradient-to-r from-sky-400 to-cyan-300 text-black"
                  : "bg-gray-800 text-gray-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {filtered.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="relative group bg-[#0f172a]/80 backdrop-blur-xl border border-gray-800 rounded-2xl p-5 shadow-md transition"
            >
              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-sky-400/20 to-cyan-300/20 blur-xl"></div>

              {/* Content */}
              <div className="relative">
                <div className="flex items-center gap-4 mb-4">
                  <img src={skill.img} alt={skill.name} className="w-10 h-10" />
                  <div>
                    <h3 className="font-semibold text-gray-200">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {skill.level}% proficiency
                    </p>
                  </div>
                </div>

                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-sky-400 to-cyan-300"
                  />
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Grid Animation */}
      <style>
        {`
        @keyframes gridMove {
          from {background-position: 0 0;}
          to {background-position: 60px 60px;}
        }
        `}
      </style>

    </section>
  );
}