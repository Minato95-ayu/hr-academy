"use client";

import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/917303447520"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full text-white shadow-2xl hover:scale-110 transition duration-300 z-50"
    >
      <MessageCircle size={28} />
    </a>
  );
}