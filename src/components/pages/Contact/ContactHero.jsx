import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

export default function ContactHero() {
  return (
    <section className="relative flex items-center justify-center min-h-[400px] py-20 overflow-hidden bg-gradient-plum">
      {/* Animated Background Blobs */}
      <div 
        className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[80px]" 
        aria-hidden="true"
      />
      <div 
        className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-primary-light/10 blur-[70px]" 
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1 
            className="text-white font-heading font-extrabold mb-6 leading-tight"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Contact <span className="text-accent">Us</span>
          </motion.h1>

          <motion.div 
            className="flex justify-center items-center gap-3 text-white/70 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <NavLink 
              to="/" 
              className="hover:text-accent transition-colors duration-300"
            >
              Home
            </NavLink>
            <span className="text-accent">/</span>
            <span className="text-accent">Contact</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Decorative Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
    </section>
  );
}
