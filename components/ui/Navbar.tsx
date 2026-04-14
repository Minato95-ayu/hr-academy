"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full bg-[#0f172a]/80 backdrop-blur-md text-white px-6 py-4 flex justify-between items-center z-50"
    >
      
      {/* 🔥 Logo + Name */}
      <div className="flex items-center gap-3 cursor-pointer">
        <Image
          src="/logo.png"
          alt="HR Academy Logo"
          width={40}
          height={40}
          className="rounded-full hover:scale-110 transition"
        />
        <h1 className="text-xl font-bold text-orange-500">
          HR Academy
        </h1>
      </div>

      {/* 🔥 Menu */}
      <div className="space-x-6 hidden md:flex">
        <a href="#" className="hover:text-orange-400 transition">Home</a>
        <a href="#" className="hover:text-orange-400 transition">Courses</a>
        <a href="#" className="hover:text-orange-400 transition">Contact</a>
      </div>

    </motion.nav>
  );
}