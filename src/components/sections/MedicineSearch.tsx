"use client";

import { motion } from "framer-motion";

const categories = [
  "Painkillers",
  "Antibiotics",
  "Diabetes Care",
  "Baby Care",
  "Skin Care",
  "Supplements",
];

const sampleMedicines = [
  { id: 1, name: "Paracetamol 500mg", category: "Painkillers", price: 45, image: "💊" },
  { id: 2, name: "Amoxicillin 250mg", category: "Antibiotics", price: 120, image: "💊" },
  { id: 3, name: "Metformin 500mg", category: "Diabetes Care", price: 85, image: "💊" },
  { id: 4, name: "Diaper Pack XL", category: "Baby Care", price: 350, image: "👶" },
  { id: 5, name: "Cetirizine 10mg", category: "Allergy", price: 55, image: "💊" },
  { id: 6, name: "Vitamin D3", category: "Supplements", price: 200, image: "💊" },
  { id: 7, name: "Calamine Lotion", category: "Skin Care", price: 75, image: "🧴" },
  { id: 8, name: "Diclofenac Gel", category: "Painkillers", price: 90, image: "🧴" },
];

export function MedicineSearchSection() {
  return (
    <section className="relative py-32 px-6 bg-black/60 backdrop-blur-sm" id="medicines">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.95]">
            <span className="block">FIND YOUR</span>
            <span className="block text-white">MEDICINES.</span>
          </h2>
          <p className="mt-6 text-xl text-white/60 max-w-2xl mx-auto">
            Search from our wide range of genuine medicines. Quick, easy, and delivered to your door.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-3xl mx-auto mb-12"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Search medicines, health products..."
              className="w-full px-6 py-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-[var(--accent)] focus:shadow-[0_0_30px_var(--accent-glow)] transition-all duration-300"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-3 bg-[var(--accent)] text-black font-semibold rounded-full hover:bg-[var(--accent)]/80 transition-colors">
              Search
            </button>
          </div>
        </motion.div>

        {/* Category Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-white text-sm font-medium uppercase tracking-wider transition-all duration-300 hover:bg-white/10 hover:border-[var(--accent)] hover:shadow-[0_0_20px_var(--accent-glow)]"
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Medicine Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sampleMedicines.map((medicine, index) => (
            <motion.div
              key={medicine.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.05,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <div className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-500 hover:bg-white/8 hover:border-[var(--accent)] hover:shadow-[0_0_40px_var(--accent-glow)]">
                {/* Product Image Placeholder */}
                <div className="aspect-square mb-4 rounded-xl bg-white/5 flex items-center justify-center text-6xl border border-white/10 group-hover:border-[var(--accent)]/30 transition-colors">
                  {medicine.image}
                </div>

                {/* Product Info */}
                <div className="space-y-2">
                  <span className="text-xs text-white/40 uppercase tracking-wider">
                    {medicine.category}
                  </span>
                  <h3 className="text-lg font-semibold text-white group-hover:text-[var(--accent)] transition-colors">
                    {medicine.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-white">
                      ₹{medicine.price}
                    </span>
                    <button className="px-4 py-2 bg-[var(--accent)]/10 border border-[var(--accent)]/30 rounded-full text-[var(--accent)] text-sm font-semibold hover:bg-[var(--accent)] hover:text-black transition-all duration-300">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-sm text-white/30 mt-12">
          Sample products for demo purposes. Medicines shown are not real products.
        </p>
      </div>
    </section>
  );
}