"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center px-6"
    >
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 70, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-6xl md:text-8xl lg:text-[140px] font-black tracking-tight leading-[0.92] uppercase"
          style={{ letterSpacing: "-0.03em" }}
        >
          <span className="block">NOT JUST A</span>
          <span className="block text-[var(--accent)]">PHARMACY.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-8 text-lg md:text-xl lg:text-2xl text-white/60 max-w-2xl mx-auto tracking-wide"
        >
          Care you can trust, delivered fast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-14 flex flex-col sm:flex-row gap-5 items-center justify-center"
        >
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-white font-medium uppercase tracking-wider transition-all duration-300 hover:bg-white/10 hover:border-[var(--accent)] hover:shadow-[0_0_45px_var(--accent-glow)]"
          >
            Order on WhatsApp
          </a>
          <a
            href="tel:+91XXXXXXXXXX"
            className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-white font-medium uppercase tracking-wider transition-all duration-300 hover:bg-white/10 hover:border-white/30"
          >
            Call Now
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/35"
      >
        <span className="text-xs uppercase tracking-widest">Scroll to continue</span>
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="block h-5 w-px bg-white/25"
        />
      </motion.div>
    </section>
  );
}