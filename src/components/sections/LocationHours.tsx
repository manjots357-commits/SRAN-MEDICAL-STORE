"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

export function LocationHoursSection() {
  const hours = [
    { day: "Monday", hours: "8:00 AM - 9:00 PM" },
    { day: "Tuesday", hours: "8:00 AM - 9:00 PM" },
    { day: "Wednesday", hours: "8:00 AM - 9:00 PM" },
    { day: "Thursday", hours: "8:00 AM - 9:00 PM" },
    { day: "Friday", hours: "8:00 AM - 9:00 PM" },
    { day: "Saturday", hours: "8:00 AM - 9:00 PM" },
    { day: "Sunday", hours: "9:00 AM - 6:00 PM" },
  ];

  return (
    <section className="relative py-32 px-6 bg-black/60 backdrop-blur-sm" id="contact">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.95]">
            <span className="block">VISIT</span>
            <span className="block text-white">US.</span>
          </h2>
          <p className="mt-6 text-xl text-white/60 max-w-2xl mx-auto">
            Find us in the heart of Tarn Taran, Punjab. We are here to serve you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px] rounded-2xl overflow-hidden bg-white/5 border border-white/10"
          >
            {/* Map Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-4">
                <MapPin className="w-16 h-16 text-[var(--accent)] mx-auto" />
                <p className="text-white/60 text-lg">Google Maps Integration</p>
                <p className="text-white/40 text-sm max-w-xs mx-auto">
                  Embed your actual location here. This is a placeholder for the Google Maps embed.
                </p>
              </div>
            </div>

            {/* Decorative grid overlay */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: "50px 50px",
              }}
            />
          </motion.div>

          {/* Right: Info & Hours */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-8"
          >
            {/* Address Card */}
            <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Address</h3>
                  <p className="text-white/70 leading-relaxed">
                    SRAN Medical Store<br />
                    Near [Landmark], Tarn Taran<br />
                    Punjab, India - 143401
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Store Hours</h3>
                  <p className="text-sm text-white/50">Sample hours — confirm with client</p>
                </div>
              </div>

              {/* Hours List */}
              <div className="space-y-3">
                {hours.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                  >
                    <span className="text-white font-medium w-32">{item.day}</span>
                    <span className="text-white/70 text-sm">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-8 py-4 bg-[var(--accent)] text-black font-semibold rounded-full text-center uppercase tracking-wider hover:bg-[var(--accent)]/80 transition-colors"
              >
                WhatsApp Us
              </a>
              <a
                href="tel:+91XXXXXXXXXX"
                className="flex-1 px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-semibold rounded-full text-center uppercase tracking-wider hover:bg-white/10 hover:border-white/30 transition-all duration-300"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}