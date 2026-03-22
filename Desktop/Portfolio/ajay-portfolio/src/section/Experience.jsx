import { motion } from "framer-motion";

/* ===== Experience Data ===== */
const experienceData = [
  {
    role: "Java Backend Developer Trainee",
    company: "Programming Pathshala",
    duration: "Jun 2025 – Sep 2025",

    // 🔗 Google Drive Certificate Link
    certificate:
      "https://drive.google.com/file/d/1iBCcz6fqw47G9Mh5mEClgfGopZtOvSs3/view?usp=sharing",

    points: [
      "Developed and optimized 20+ RESTful APIs using Java, Spring Boot, and MySQL, improving data retrieval speed by 30%.",
      "Implemented CRUD operations, authentication, and robust error handling using a 3-tier MVC architecture, boosting code reusability by 40%.",
      "Tested 20+ APIs using Postman and deployed backend modules on Apache Tomcat, ensuring 100% functionality and zero runtime errors.",
    ],

    tech: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Hibernate",
      "MySQL",
      "Postman",
      "OOPs",
      "MVC",
    ],
  },
];

export default function Experience() {

  const openCertificate = (url) => {
    window.open(url, "_blank");
  };

  return (

    <section
      id="experience"
      className="relative py-24 bg-[#020617] overflow-hidden"
    >

      {/* ===== Background Glow ===== */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-cyan-400/10 blur-3xl"></div>

      {/* ===== Grid Background ===== */}
      <div className="absolute inset-0 opacity-[0.06]">
        <div className="w-full h-full bg-[linear-gradient(#38bdf8_1px,transparent_1px),linear-gradient(to_right,#38bdf8_1px,transparent_1px)] bg-[size:60px_60px] animate-[gridMove_20s_linear_infinite]" />
      </div>

      {/* ===== Floating Particles ===== */}
      {[...Array(8)].map((_, i) => (
        <motion.span
          key={i}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: i,
          }}
          className="absolute w-2 h-2 bg-sky-400 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}

      <div className="max-w-5xl mx-auto px-6 relative z-10">

        {/* ===== Heading ===== */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-200">
            My <span className="text-sky-400">Experience</span>
          </h2>
        </div>

        {/* ===== Timeline ===== */}
        <div className="relative border-l border-gray-700">

          {experienceData.map((exp, i) => (

            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-12 ml-8 relative group"
            >

              {/* Dot */}
              <div className="absolute -left-[34px] top-3 w-5 h-5 bg-sky-400 rounded-full border-4 border-[#020617] group-hover:shadow-[0_0_12px_#38bdf8] transition"></div>

              {/* Card */}
              <div className="bg-[#0f172a]/80 backdrop-blur-xl border border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

                {/* Top Section */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">

                  <div>

                    <h3 className="text-lg font-semibold text-gray-200">
                      {exp.role}
                    </h3>

                    <p className="text-sky-400 text-sm mt-1">
                      {exp.company}
                    </p>

                  </div>

                  <span className="text-gray-400 text-sm">
                    {exp.duration}
                  </span>

                </div>

                {/* Points */}
                <ul className="mt-4 space-y-2 text-gray-400 text-sm">

                  {exp.points.map((p, idx) => (
                    <li key={idx}>
                      • {p}
                    </li>
                  ))}

                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-4">

                  {exp.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs rounded-full bg-gray-800 text-gray-300"
                    >
                      {t}
                    </span>
                  ))}

                </div>

                {/* ===== Certificate Button ===== */}
                <button

                  onClick={() => openCertificate(exp.certificate)}

                  className="mt-6 px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-medium hover:scale-105 transition-all duration-300 shadow-md hover:shadow-sky-500/40"

                >

                  View Certificate

                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* ===== Grid Animation ===== */}
      <style>
        {`
        @keyframes gridMove {

          from {
            background-position: 0 0;
          }

          to {
            background-position: 60px 60px;
          }

        }
        `}
      </style>

    </section>

  );
}