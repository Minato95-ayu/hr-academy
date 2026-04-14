"use client";

import { motion } from "framer-motion";

const videos = [
  { title: "Demo Class 1", id: "DjvJ-iZlciA" },
  { title: "Demo Class 2", id: "foBgwSZ1Lck" },
  { title: "Demo Class 3", id: "iohpXbr1bhA" },
  { title: "Demo Class 4", id: "RO1FUWiyUZM" },
  { title: "Demo Class 5", id: "ZP1Uqwqmwhs" },
  { title: "Demo Class 6", id: "jxvPVbfrj1M" }, // 👈 NEW
];

export default function VideoSection() {
  return (
    <section className="bg-[#020617] text-white py-20 px-6 text-center">
      
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-orange-400 mb-10"
      >
        Watch Our Demo Classes 🎥
      </motion.h2>
      <p className="text-gray-400 mb-6">
  See how we teach and why students love us ❤️
</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {videos.map((video, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="bg-[#0f172a] p-4 rounded-xl shadow-lg hover:scale-105 transition"
          >
            <h3 className="text-orange-400 mb-3 font-semibold">
              {video.title}
            </h3>

            <iframe
              className="w-full h-[200px] rounded-lg"
              src={`https://www.youtube.com/embed/${video.id}`}
              title={video.title}
              allowFullScreen
            ></iframe>
          </motion.div>
        ))}

      </div>
    </section>
  );
}