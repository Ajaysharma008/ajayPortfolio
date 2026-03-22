import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

export default function ProjectCard({
  title = "Project Title",
  description = "Short description about your project.",
  image = "https://via.placeholder.com/600x400",
  tech = ["React", "Tailwind"],
  github = "#",
  live = "#",
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="bg-white dark:bg-[#0f172a] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-xl transition flex flex-col h-full"
    >

      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={image}
          alt={title}

          className="w-full h-52
          object-cover
          object-[center_30%]
          transition duration-500 hover:scale-105"
        />

        {/* overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 hover:opacity-100 transition"></div>

      </div>



      {/* Content */}
      <div className="p-5 space-y-4 flex flex-col flex-grow">

        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">

          {title}

        </h3>


        {/* Description */}
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed flex-grow">

          {description}

        </p>


        {/* Tech */}
        <div className="flex flex-wrap gap-2">

          {tech.map((item, i) => (

            <span
              key={i}

              className="px-3 py-1 text-xs rounded-full
              bg-gray-100 dark:bg-gray-800
              text-gray-700 dark:text-gray-300"
            >

              {item}

            </span>

          ))}

        </div>



        {/* Buttons */}
        <div className="flex gap-3 pt-2">

          <a
            href={github}
            target="_blank"

            className="flex items-center gap-2 px-4 py-2 rounded-lg
            bg-gray-100 dark:bg-gray-800
            text-gray-800 dark:text-gray-200
            text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >

            <Github size={16} />

            Code

          </a>



          <a
            href={live}
            target="_blank"

            className="flex items-center gap-2 px-4 py-2 rounded-lg
            bg-gradient-to-r from-sky-400 to-cyan-300
            text-black text-sm font-medium
            hover:opacity-90 transition"
          >

            <ExternalLink size={16} />

            Live

          </a>

        </div>

      </div>

    </motion.div>
  );
}