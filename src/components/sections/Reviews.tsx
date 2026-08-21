"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Simran Kaur",
    rating: 5,
    quote: "Fast delivery and genuine medicines. Best pharmacy in Tarn Taran!",
    location: "Tarn Taran",
  },
  {
    name: "Harpreet Singh",
    rating: 5,
    quote: "The pharmacist always explains dosages clearly. Highly recommended!",
    location: "Tarn Taran",
  },
  {
    name: "Gurjeet Kaur",
    rating: 5,
    quote: "Ordered medicines at midnight and got delivery within 2 hours. Amazing service!",
    location: "Tarn Taran",
  },
  {
    name: "Manjit Singh",
    rating: 4,
    quote: "Good range of products and affordable prices. Will order again.",
    location: "Tarn Taran",
  },
  {
    name: "Balwinder Kaur",
    rating: 5,
    quote: "Very helpful staff. They even helped me find a rare medicine.",
    location: "Tarn Taran",
  },
  {
    name: "Sukhwinder Singh",
    rating: 5,
    quote: "Reliable and trustworthy. My family&apos;s go-to pharmacy.",
    location: "Tarn Taran",
  },
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < rating ? "text-yellow-400" : "text-white/20"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

export function ReviewsSection() {
  return (
    <section className="relative py-32 px-6 bg-black/55 backdrop-blur-sm overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[var(--accent)]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.95]">
            <span className="block">TRUSTED BY</span>
            <span className="block text-[var(--accent)]">THOUSANDS.</span>
          </h2>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <div className="relative h-full p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-500 hover:bg-white/8 hover:border-[var(--accent)] hover:shadow-[0_0_40px_var(--accent-glow)]">
                {/* Quote Icon */}
                <div className="text-[var(--accent)] text-4xl mb-4 opacity-50">
                  &ldquo;
                </div>

                {/* Quote */}
                <p className="text-white/90 text-lg leading-relaxed mb-6 flex-1">
                  {review.quote}
                </p>

                {/* Rating */}
                <div className="mb-4">
                  <StarRating rating={review.rating} />
                </div>

                {/* Author */}
                <div className="pt-4 border-t border-white/10">
                  <p className="font-semibold text-white">{review.name}</p>
                  <p className="text-sm text-white/50">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-sm text-white/30 mt-12">
          Sample reviews for demo purposes.
        </p>
      </div>
    </section>
  );
}