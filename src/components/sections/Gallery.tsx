"use client";

import { motion } from "framer-motion";

const galleryImages = [
  { id: 1, title: "Store Front", color: "from-[var(--accent)]/20 to-blue-500/20" },
  { id: 2, title: "Medicine Shelves", color: "from-purple-500/20 to-[var(--accent)]/20" },
  { id: 3, title: "Consultation Area", color: "from-blue-500/20 to-purple-500/20" },
  { id: 4, title: "Delivery Counter", color: "from-[var(--accent)]/10 to-blue-500/10" },
  { id: 5, title: "Products Display", color: "from-purple-500/10 to-[var(--accent)]/10" },
  { id: 6, title: "Exterior View", color: "from-blue-500/10 to-purple-500/10" },
];

export function GallerySection() {
  return (
    <section className="relative py-32 px-6 bg-black/60 backdrop-blur-sm">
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
            <span className="block">OUR</span>
            <span className="block text-[var(--accent)]">STORE.</span>
          </h2>
          <p className="mt-6 text-xl text-white/60 max-w-2xl mx-auto">
            Take a look inside SRAN Medical Store.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              whileHover={{ scale: 1.03 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br ${image.color} border border-white/10"
            >
              {/* Image Placeholder */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${image.color} transition-transform duration-700 group-hover:scale-110`}
              >
                {/* Placeholder icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="w-16 h-16 text-white/20"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-xl font-semibold uppercase tracking-wider">
                  {image.title}
                </span>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: "inset 0 0 30px var(--accent-glow)" }}
              />
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-sm text-white/30 mt-12">
          Sample images for demo purposes. Replace with actual store photos.
        </p>
      </div>
    </section>
  );
}