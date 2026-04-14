"use client";

import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [studentClass, setStudentClass] = useState("");

  const handleSubmit = () => {
    const message = `Hello HR Academy,%0A
I want consultation for admission.%0A
Name: ${name}%0A
Phone: ${phone}%0A
Class: ${studentClass}%0A
Please suggest nearest branch (A Block / B Block / K Block - Jahangirpuri).`;

    window.open(`https://wa.me/917303447520?text=${message}`, "_blank");
  };

  return (
    <section className="bg-[#020617] text-white py-20 px-6 text-center">
      <h2 className="text-3xl font-bold text-orange-400 mb-8">
        Book Your Seat Now 🚀
      </h2>

      <div className="max-w-md mx-auto space-y-4">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded bg-gray-800"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full p-3 rounded bg-gray-800"
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="text"
          placeholder="Class (e.g. 10th)"
          className="w-full p-3 rounded bg-gray-800"
          onChange={(e) => setStudentClass(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-orange-500 py-3 rounded text-lg font-semibold"
        >
          Submit
        </button>

      </div>
    </section>
  );
}