import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { AIProjectsSection } from "@/components/ai-projects-section";
import { CaseStudySection } from "@/components/case-study-section";
import { ArchitectureSection } from "@/components/architecture-section";
import { RecognitionSection } from "@/components/recognition-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <AIProjectsSection />
        <CaseStudySection />
        <ArchitectureSection />
        <RecognitionSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
