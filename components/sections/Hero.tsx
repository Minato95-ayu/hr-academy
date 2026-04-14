"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-white text-center px-6 overflow-hidden">

      {/* 🔥 Background Image */}
      <Image
        src="/gallery/group.jpg"
        alt="Students"
        fill
        className="object-cover opacity-20"
      />

      {/* 🔥 Overlay */}
      <div className="absolute inset-0 bg-[#020617]/80"></div>

      {/* 🔥 Content */}
      <div className="relative z-10 max-w-2xl">

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold"
        >
          Not Just Coaching.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-gray-300 text-lg"
        >
          A System That Builds Your Future 🚀
        </motion.p>

        {/* 🚀 CTA Buttons */}
        <div className="mt-6 flex flex-col md:flex-row gap-4 justify-center">

          <motion.a
            href="https://wa.me/917303447520?text=Hello%20HR%20Academy%2C%20I%20want%20to%20join%20classes"
            target="_blank"
            whileHover={{ scale: 1.1 }}
            className="bg-orange-500 px-8 py-3 rounded-full text-lg font-semibold shadow-lg"
          >
            Join Now 🚀
          </motion.a>

          <motion.a
            href="#videos"
            whileHover={{ scale: 1.1 }}
            className="border border-white px-8 py-3 rounded-full text-lg"
          >
            Watch Demo 🎥
          </motion.a>

        </div>

        {/* ⚠️ Urgency */}
        <p className="text-red-400 mt-4">
          ⚠️ Limited Seats Available
        </p>

      </div>
    </section>
  );
}