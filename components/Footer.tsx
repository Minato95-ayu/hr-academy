export default function Footer() {
  return (
    <footer className="bg-[#020617] text-gray-400 py-10 px-6 text-center">
      <h2 className="text-xl font-bold text-orange-400 mb-2">
        HR Academy
      </h2>

      <p className="mb-2">
        J Block 1188, Jahangirpuri, Delhi
      </p>

      <p className="mb-4">
        📞 +91 7303447520
      </p>

      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} HR Academy. All rights reserved.
      </p>
    </footer>
  );
}