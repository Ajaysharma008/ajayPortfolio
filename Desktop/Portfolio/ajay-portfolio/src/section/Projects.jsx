import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { useState } from "react";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const projects = [

    // Templete
 {
  title: "BizFlow Backend Server",
  description: "Spring Boot backend providing secure REST APIs for managing business workflow and data operations.",
  image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
  tech: ["Spring Boot", "Java", "MySQL", "REST API"],
  github: "https://github.com/Ajaysharma008/bizflow-backend-server",
  live: "#",
  type: "Backend",
},


{
  title: "Taxi Management System",
  description: "Full-stack taxi booking system with secure admin panel, authentication, and CRUD modules for bookings, services, and contact queries.",
  image: "https://images.unsplash.com/photo-1556122071-e404eaedb77f",
  tech: ["Java", "Spring Boot", "MySQL", "Thymeleaf", "Bootstrap", "JavaScript"],
  github: "https://github.com/Ajaysharma008/Taxi-Management-springboot",
  live: "#",
  type: "Full Stack",
},

{
  title: "Sales Tax Analytics Dashboard",
  description: "Interactive Power BI dashboard analyzing taxable sales, computed tax, returns, and regional performance using advanced DAX KPIs.",
  image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  tech: ["Power BI", "DAX", "Data Analysis", "Visualization"],
  github: "https://github.com/Ajaysharma008/power_bi_dashboard",
  live: "#",
  type: "Data Analytics",
},

];

  /* ===== FILTER ===== */
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.type === filter);

  const visible = showAll ? filtered : filtered.slice(0, 3);

  return (
    <section id="projects" className="relative py-24 bg-[#020617] overflow-hidden">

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
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0.3,
          }}
          animate={{
            x: [
              Math.random() * window.innerWidth,
              Math.random() * window.innerWidth,
            ],
            y: [
              Math.random() * window.innerHeight,
              Math.random() * window.innerHeight,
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
        <h2 className="text-4xl font-bold text-center mb-10 text-gray-200">
          Featured  <span className="text-sky-400">Work</span>
        </h2>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-10 flex-wrap">
          {["All", "React", "AI", "Fullstack"].map((item) => (
            <button
              key={item}
              onClick={() => {
                setFilter(item);
                setShowAll(false);
              }}
              className={`px-5 py-2 rounded-full ${
                filter === item
                  ? "bg-gradient-to-r from-sky-400 to-cyan-300 text-black"
                  : "bg-gray-800 text-gray-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((project, i) => (
            <motion.div
              key={project.title + i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>

        {/* Show More */}
        {filtered.length > 3 && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 text-black font-semibold"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          </div>
        )}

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