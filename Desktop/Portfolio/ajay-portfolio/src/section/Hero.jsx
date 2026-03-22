import { motion, useMotionValue, useTransform } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import Button from "../components/Button";
import profileImg from "../assets/images/profile.png";

export default function Hero() {

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [12, -12]);
  const rotateY = useTransform(x, [-50, 50], [-12, 12]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-white dark:bg-[#020617]"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT */}
        <div className="space-y-6">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-gray-200"
          >
            Hi, I'm{" "}

            <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">

              <TypeAnimation
                sequence={[
                  "Ajay Sharma",
                  2000,
                  "",
                  500,
                ]}
                speed={50}
                repeat={Infinity}
              />

            </span>

          </motion.h1>


          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-xl min-h-[80px]"
          >
            I'm a passionate{" "}
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "Frontend Developer",
                2000,
                "React Specialist",
                2000,
                "Software Engineer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="text-sky-500 font-semibold"
              repeat={Infinity}
            />{" "}
            who builds modern, responsive
            and scalable web applications with clean UI & smooth UX.
          </motion.p>


          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex gap-4 flex-wrap"
          >

            <Button
              text="Download CV"
              onClick={() =>
                window.open(
                  "https://drive.google.com/file/d/10RlsZ9feTcpJ1KbelDnYYVkLFWyhOB7x/view?usp=sharing",
                  "_blank"
                )
              }
            />

            <Button
              text="Contact Me"
              type="outline"
              onClick={() =>
                document.getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
              }
            />

          </motion.div>


          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex gap-4 pt-2"
          >

            <a
              href="https://github.com/Ajaysharma008"
              className="p-3 rounded-xl bg-gray-200 dark:bg-gray-800 hover:text-sky-400 transition"
            >
              <Github />
            </a>

            <a
              href="https://www.linkedin.com/in/ajaysharma0007/"
              className="p-3 rounded-xl bg-gray-200 dark:bg-gray-800 hover:text-sky-400 transition"
            >
              <Linkedin />
            </a>

            <a
              href="mailto:ajaysharma201002@gmail.com"
              className="p-3 rounded-xl bg-gray-200 dark:bg-gray-800 hover:text-sky-400 transition"
            >
              <Mail />
            </a>

          </motion.div>

        </div>



        {/* RIGHT IMAGE */}
        <div className="flex justify-center">

          <div className="relative flex items-center justify-center">

            <div className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400 blur-2xl opacity-30 animate-spin-slow"></div>

            <div className="absolute w-[500px] h-[500px] bg-gradient-to-tr from-transparent via-sky-400/30 to-transparent rotate-45 blur-3xl animate-beam"></div>

            {[...Array(12)].map((_, i) => (
              <span
                key={i}
                className="absolute w-2 h-2 bg-sky-400 rounded-full opacity-70 animate-float"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}

            <motion.img
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY }}
              src={profileImg}
              alt="hero"
              className="relative w-[280px] h-[280px]
              object-cover object-[center_35%]
              rounded-full border-4 border-sky-400 shadow-2xl"
            />

          </div>

        </div>

      </div>
    </section>
  );
}