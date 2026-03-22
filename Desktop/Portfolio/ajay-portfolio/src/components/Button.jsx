import { motion } from "framer-motion";

export default function Button({
  text = "Click Me",
  onClick,
  type = "primary",   // primary | outline | ghost
  size = "md",        // sm | md | lg
  icon = null,
}) {
  /* ===== Size Styles ===== */
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3 text-lg",
  };

  /* ===== Type Styles ===== */
  const types = {
    primary:
      "bg-gradient-to-r from-sky-400 to-cyan-300 text-black hover:opacity-90",
    outline:
      "border border-sky-400 text-sky-400 hover:bg-sky-400 hover:text-black",
    ghost:
      "text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      className={`rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 shadow-md ${sizes[size]} ${types[type]}`}
    >
      {icon && <span>{icon}</span>}
      {text}
    </motion.button>
  );
}