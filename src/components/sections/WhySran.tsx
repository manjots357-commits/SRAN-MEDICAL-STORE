"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  ShieldCheck,
  Truck,
  FlaskRound,
  RotateCcw,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Genuine Medicines",
    description: "100% authentic products sourced directly from authorized distributors.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Free delivery across Tarn Taran within 2 hours — urgent orders prioritized.",
  },
  {
    icon: FlaskRound,
    title: "Verified Pharmacist",
    description: "Licensed pharmacists on call to answer your medication questions.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Hassle-free returns on non-prescription items within 7 days.",
  },
];

function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.18);
    y.set((e.clientY - cy) * 0.18);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
}

export function TrustQualitySection() {
  return (
    <section className="relative py-32 px-6 bg-transparent" id="about">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.95]">
            <span className="block">MORE THAN A</span>
            <span className="block text-[var(--accent)]">MEDICINE.</span>
          </h2>
          <p className="mt-6 text-xl text-white/60 max-w-2xl mx-auto">
            We are your health partners. Trust, speed, and care — that is our formula.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 60, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="group"
              >
                <Magnetic>
                  <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-500 hover:bg-white/8 hover:border-[var(--accent)] hover:shadow-[0_0_50px_var(--accent-glow)] h-full">
                    <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20">
                      <Icon className="w-8 h-8 text-[var(--accent)]" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 uppercase tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Magnetic>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}