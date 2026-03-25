import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import BentoGrid from "@/components/BentoGrid";
import SplitView from "@/components/SplitView";
import LeadMagnet from "@/components/LeadMagnet";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <HeroSection />
      <TrustBar />
      <BentoGrid />
      <SplitView />
      <LeadMagnet />
      <Footer />
    </main>
  );
}
