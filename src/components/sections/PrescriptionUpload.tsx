"use client";

import { motion } from "framer-motion";

export function PrescriptionUploadSection() {
  return (
    <section className="relative py-32 px-6 bg-black/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: 3D Prescription Pad Visual */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg aspect-[3/4]">
              {/* Prescription Pad 3D Effect */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/20 to-transparent rounded-3xl blur-3xl"
                style={{ transform: "translateZ(0)" }}
              />
              <motion.div
                whileHover={{ rotateX: 5, rotateY: -5 }}
                transition={{ duration: 0.4 }}
                className="relative w-full h-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
                style={{
                  transform: "perspective(1000px) rotateY(-8deg) rotateX(5deg)",
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 60px rgba(0, 191, 166, 0.15)",
                }}
              >
                {/* Prescription Content */}
                <div className="p-8 md:p-12 h-full flex flex-col">
                  {/* Header */}
                  <div className="mb-8 pb-6 border-b border-white/10">
                    <div className="text-sm text-white/40 uppercase tracking-widest mb-2">
                      Prescription
                    </div>
                    <div className="h-px w-32 bg-[var(--accent)] mb-4" />
                    <div className="text-xs text-white/50 leading-relaxed space-y-1">
                      <p>Dr. [Doctor&apos;s Name]</p>
                      <p>Medical Practitioner</p>
                      <p>Reg. No: XXXXXX</p>
                    </div>
                  </div>

                  {/* Medicine List */}
                  <div className="flex-1 space-y-4">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="space-y-2"
                      >
                        <div className="h-3 bg-white/20 rounded w-3/4" />
                        <div className="h-2 bg-white/10 rounded w-1/2" />
                        <div className="h-2 bg-white/10 rounded w-2/3" />
                      </div>
                    ))}
                  </div>

                  {/* Signature */}
                  <div className="mt-8 pt-6 border-t border-white/10">
                    <div className="h-16 bg-white/5 rounded border border-dashed border-white/20 flex items-center justify-center">
                      <span className="text-xs text-white/30 uppercase tracking-widest">
                        Doctor&apos;s Signature
                      </span>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-[var(--accent)]/10 blur-2xl" />
                <div className="absolute bottom-8 left-8 w-16 h-16 rounded-full bg-white/5 blur-xl" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Upload Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-7xl font-black tracking-tight uppercase leading-[0.95]">
              <span className="block">UPLOAD</span>
              <span className="block text-[var(--accent)]">PRESCRIPTION.</span>
            </h2>

            <p className="text-xl text-white/60 leading-relaxed">
              Prescription medicines require a valid doctor&apos;s prescription. Upload yours and we&apos;ll confirm availability and deliver within hours.
            </p>

            {/* Upload Area */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative p-12 rounded-2xl border-2 border-dashed border-white/20 bg-white/5 backdrop-blur-md transition-all duration-300 hover:border-[var(--accent)] hover:bg-white/8"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                {/* Upload Icon */}
                <div className="w-16 h-16 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[var(--accent)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>

                <div>
                  <p className="text-lg font-semibold text-white mb-1">
                    Drop your prescription here
                  </p>
                  <p className="text-sm text-white/50">
                    or click to browse files
                  </p>
                </div>

                <p className="text-xs text-white/30">
                  Supports: PDF, JPG, PNG (Max 10MB)
                </p>
              </div>

              {/* Click to upload button */}
              <button className="mt-6 px-8 py-3 bg-[var(--accent)] text-black font-semibold rounded-full hover:bg-[var(--accent)]/80 transition-colors">
                Upload Prescription
              </button>
            </motion.div>

            {/* WhatsApp CTA */}
            <p className="text-sm text-white/40">
              We&apos;ll confirm your prescription and delivery details on WhatsApp.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}