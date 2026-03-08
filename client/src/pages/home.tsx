import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/home/scroll-to-top";
import HeroSection from "@/components/home/hero-section";
import ResumeSection from "@/components/home/resume-section";
import ProjectsSection from "@/components/home/projects-section";
import ContactSection from "@/components/home/contact-section";

export default function Home() {
  return (
    <div className="premium-bg scroll-container">
      <Navbar />

      <main>
        <section id="hero" className="scroll-section pt-16 md:pt-20 min-h-screen flex items-center">
          <div className="scroll-content relative z-10">
            <HeroSection />
          </div>
        </section>

        <div className="section-divider" />

        <section id="resume" className="scroll-section">
          <div className="scroll-content relative z-10">
            <ResumeSection />
          </div>
        </section>

        <div className="section-divider" />

        <section id="projects" className="scroll-section">
          <div className="scroll-content relative z-10">
            <ProjectsSection />
          </div>
        </section>

        <div className="section-divider" />

        <section id="contact" className="scroll-section">
          <div className="scroll-content relative z-10">
            <ContactSection />
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
