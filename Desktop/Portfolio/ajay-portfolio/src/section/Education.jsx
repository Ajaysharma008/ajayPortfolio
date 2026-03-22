import { motion } from "framer-motion";
import { useState, useRef } from "react";

/* ===== Education Data ===== */
const educationData = [
  {
    title: "B.Tech - Computer Science and Engineering",
    place: "Lovely Professional University, Phagwara",
    year: "Aug 2023 - Present",
    percent: 8.8,
    img: "https://cdn-icons-png.flaticon.com/512/3135/3135755.png",
  },
  {
    title: "Intermediate",
    place: "Jeevan Jyoti Public School, Palwal",
    year: "Apr 2021 - Mar 2022",
    percent: 9.2,
    img: "https://cdn-icons-png.flaticon.com/512/201/201614.png",
  },
  {
    title: "Matriculation",
    place: "B.S.M High School, Gurugram",
    year: "Apr 2019 - Mar 2020",
    percent: 9.2,
    img: "https://cdn-icons-png.flaticon.com/512/3135/3135810.png",
  },
];

export default function Education() {
  const [hovered, setHovered] = useState(null);
  const stepSound = useRef(null);

  const playStep = () => stepSound.current?.play();

  return (
    <section id="education" className="relative py-24 bg-[#020617] overflow-hidden">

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
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 12 + i,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      <audio ref={stepSound} src="/assets/sounds/step.mp3" preload="auto" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-200">
            Academic  <span className="text-sky-400">Qualifications</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Base Line */}
          <div className="absolute left-5 top-0 w-[2px] h-full bg-gray-700"></div>

          {/* Progress Line */}
          <motion.div
            animate={{
              height:
                hovered === null
                  ? "0%"
                  : `${(hovered + 1) * (100 / educationData.length)}%`,
            }}
            transition={{ duration: 0.4 }}
            className="absolute left-5 top-0 w-[2px] bg-gradient-to-b from-sky-400 to-cyan-300"
          />

          {/* Runner */}
          {hovered !== null && (
            <motion.div
              animate={{
                top: `${(hovered + 1) * (100 / educationData.length)}%`,
              }}
              transition={{ duration: 0.4 }}
              onUpdate={playStep}
              className="absolute left-[7px] -translate-y-1/2"
            >
              <div className="absolute inset-0 blur-xl bg-sky-400/40 rounded-full"></div>

              <motion.img
                src="https://cdn4.iconfinder.com/data/icons/medical-and-health-16/128/156-512.png"
                alt="runner"
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 0.4 }}
                className="relative w-7 h-7 rounded-full mix-blend-multiply"
              />
            </motion.div>
          )}

          {/* Cards */}
          <div className="space-y-12 ml-12">

            {educationData.map((edu, i) => {
              const radius = 35;
              const circumference = 2 * Math.PI * radius;
              const offset =
                circumference - (edu.percent / 10) * circumference;

              return (
                <motion.div
                  key={i}
                  onHoverStart={() => setHovered(i)}
                  onHoverEnd={() => setHovered(null)}
                >

                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="bg-[#0f172a]/80 backdrop-blur-xl border border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-xl transition"
                  >

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-4">
                        <img src={edu.img} alt="edu" className="w-14 h-14" />

                        <div>
                          <h3 className="font-semibold text-gray-200">
                            {edu.title}
                          </h3>
                          <p className="text-sky-400 text-sm">{edu.place}</p>
                          <p className="text-gray-400 text-sm">{edu.year}</p>
                        </div>
                      </div>

                      <div className="text-sky-400 font-semibold">
                        {edu.percent} CGPA
                      </div>

                    </div>

                  </motion.div>

                </motion.div>
              );
            })}

          </div>

        </div>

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