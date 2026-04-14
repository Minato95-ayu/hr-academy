"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  {
    src: "/gallery/WhatsApp Image 2026-04-14 at 1.47.29 PM.jpg",
    title: "summer camp fun ",
  },
  {
    src: "/gallery/WhatsApp Image 2026-04-14 at 1.48.04 PM.jpg",
    title: "Class 10 Topper - 94%",
  },
  {
    src: "/gallery/WhatsApp Image 2026-04-14 at 1.49.40 PM.jpg",
    title: "Class 4 Topper - 96%",
  },
  {
    src: "/gallery/WhatsApp Image 2026-04-14 at 1.48.48 PM.jpg",
    title: "Our Students ❤️",
  },
  {
    src: "/gallery/WhatsApp Image 2026-04-14 at 1.49.58 PM.jpg",
    title: "Class 8 Topper - 94%",
  },
];

export default function Gallery() {
  return (
    <section className="bg-[#020617] text-white py-20 px-6 text-center">
      
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-orange-400 mb-12"
      >
        Our Results & Moments 📸
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {images.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="relative group overflow-hidden rounded-xl"
          >
            <Image
              src={img.src}
              alt={img.title}
              width={500}
              height={400}
              className="rounded-xl object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
              <p className="text-lg font-semibold">{img.title}</p>
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}