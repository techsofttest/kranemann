import Breadcrumb from "@/components/ui/Breadcrumb";
import AboutHeroSection from "@/components/about/AboutHeroSection";
import AboutStorySection from "@/components/about/AboutStorySection";
import AboutStatsSection from "@/components/about/AboutStatsSection";
import AboutPillarsSection from "@/components/about/AboutPillarsSection";
import TrustCapabilitySection from "@/components/home/TrustCapabilitySection";
import ContactSection from "@/components/home/ContactSection";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">

      <AboutHeroSection />
      <AboutStorySection />
      <AboutStatsSection />
      <AboutPillarsSection />
      <TrustCapabilitySection />
      <ContactSection />
    </main>
  );
}
