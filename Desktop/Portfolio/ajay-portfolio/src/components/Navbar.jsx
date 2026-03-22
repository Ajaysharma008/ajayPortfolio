import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

/* ✅ Updated Links */
const links = ["home", "about", "skills", "education", "experience", "projects", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);

  const clickSound = useRef(null);

  /* ===== Scroll Progress + Active ===== */
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      setProgress((scrollTop / height) * 100);

      links.forEach((section) => {
        const el = document.getElementById(section);
        if (!el) return;

        const offset = el.offsetTop - 120;
        const sectionHeight = el.offsetHeight;

        if (scrollTop >= offset && scrollTop < offset + sectionHeight) {
          setActive(section);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ===== Smooth Scroll ===== */
  const scrollToSection = (id) => {
    clickSound.current?.play();

    const el = document.getElementById(id);
    if (!el) return;

    window.scrollTo({
      top: el.offsetTop - 70,
      behavior: "smooth",
    });

    setOpen(false);
  };

  return (
    <>
      {/* 🔊 Click Sound */}
      <audio ref={clickSound} src="/assets/sounds/click.mp3" preload="auto" />

      {/* ===== Scroll Progress ===== */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-[60]">
        <div
          className="h-full bg-gradient-to-r from-sky-400 to-cyan-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* ===== Navbar ===== */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] lg:w-[85%] z-50">

        <div className="backdrop-blur-xl bg-white/70 dark:bg-[#020617]/80 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <h1
            onClick={() => scrollToSection("home")}
            className="cursor-pointer text-xl font-bold text-gray-800 dark:text-gray-200"
          >
            
            Ajay
            <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
             Sharma
            </span>
          </h1>

          {/* Desktop Links */}
          <ul className="hidden md:flex gap-6 lg:gap-8 font-medium items-center">
            {links.map((link) => (
              <li key={link} className="relative group">
                <button
                  onClick={() => scrollToSection(link)}
                  className={`capitalize transition ${
                    active === link
                      ? "text-sky-500"
                      : "text-gray-700 dark:text-gray-300 hover:text-sky-500"
                  }`}
                >
                  {link}
                </button>

                {/* underline */}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-gradient-to-r from-sky-400 to-cyan-300 transition-all duration-300 ${
                    active === link ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </li>
            ))}
          </ul>

          {/* Mobile Button */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* ===== Mobile Menu ===== */}
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: open ? "auto" : 0 }}
          className="overflow-hidden md:hidden backdrop-blur-xl bg-white/80 dark:bg-[#020617]/90 border border-gray-200 dark:border-gray-800 rounded-xl mt-2"
        >
          <ul className="flex flex-col items-center gap-6 py-6 font-medium">
            {links.map((link) => (
              <li key={link}>
                <button
                  onClick={() => scrollToSection(link)}
                  className={`capitalize ${
                    active === link
                      ? "text-sky-500"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </motion.div>

      </nav>
    </>
  );
}