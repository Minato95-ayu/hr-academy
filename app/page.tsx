import Hero from "@/components/sections/Hero";
import Navbar from "@/components/ui/Navbar";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import TrustMetrics from "@/components/sections/TrustMetrics";
import Courses from "@/components/sections/Courses";
import Transformation from "@/components/sections/Transformation";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import VideoSection from "@/components/sections/VideoSection";
import Gallery from "@/components/sections/Gallery"; // 👈 NEW

export default function Home() {
  return (
    <>
      <Navbar />
      
      <Hero />

      <TrustMetrics />   {/* 🔥 trust पहले दिखाओ */}

      <VideoSection />   {/* 🎥 interest build */}

      <Courses />        {/* 🎯 offer दिखाओ */}

      <Transformation /> {/* 🔄 before/after */}

      <Gallery />        {/* 📸 PROOF (most powerful) */}

      <Contact />        {/* 📞 action */}

      <Footer />

      <FloatingWhatsApp /> {/* 💬 conversion */}
    </>
  );
}