"use client";

import { motion } from "framer-motion";

export default function Transformation() {
  return (
    <section className="bg-[#0f172a] text-white py-20 px-6 text-center">
      <h2 className="text-4xl font-bold text-orange-400 mb-12">
        From Confusion → To Confidence 🚀
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
        
        {/* BEFORE */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-[#020617] p-8 rounded-xl border border-red-500"
        >
          <h3 className="text-2xl font-bold text-red-400 mb-4">
            Before Joining ❌
          </h3>
          <ul className="text-gray-400 space-y-2">
            <li>❌ Weak concepts</li>
            <li>❌ Low confidence</li>
            <li>❌ परीक्षा में डर</li>
          </ul>
        </motion.div>

        {/* AFTER */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-[#020617] p-8 rounded-xl border border-green-500"
        >
          <h3 className="text-2xl font-bold text-green-400 mb-4">
            After HR Academy ✅
          </h3>
          <ul className="text-gray-400 space-y-2">
            <li>✅ Strong concepts</li>
            <li>✅ High confidence</li>
            <li>✅ Exam ready mindset</li>
          </ul>
        </motion.div>

      </div>
    </section>
  );
}