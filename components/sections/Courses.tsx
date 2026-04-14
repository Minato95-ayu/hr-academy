"use client";

import { motion } from "framer-motion";

const courses = [
  { title: "Primary (1–5)", desc: "All subjects basics strong" },
  { title: "Middle (6–8)", desc: "Concept building + practice" },
  { title: "Secondary (9–10)", desc: "Board exam preparation" },
  { title: "Senior (11–12)", desc: "Arts, Commerce, Science" },
];

export default function Courses() {
  return (
    <section className="bg-[#020617] text-white py-20 px-6">
      <h2 className="text-4xl font-bold text-center text-orange-400 mb-12">
        Our Courses
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {courses.map((course, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-[#0f172a] p-6 rounded-xl shadow-lg border border-gray-800 hover:border-orange-400 transition"
          >
            <h3 className="text-xl font-bold text-orange-400">
              {course.title}
            </h3>
            <p className="text-gray-400 mt-3">{course.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}