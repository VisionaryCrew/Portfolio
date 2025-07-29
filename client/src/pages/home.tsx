import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import CreativeSection from "@/components/creative-section";
import PoetrySection from "@/components/poetry-section";
import ContactSection from "@/components/contact-section";
import ParticlesBackground from "@/components/particles-background";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Atmospheric Background */}
      <ParticlesBackground />
      
      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CreativeSection />
        <PoetrySection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/10">
        <div className="lone-container">
          <div className="text-center space-y-4">
            <div className="flex justify-center space-x-8 mb-8">
              {["Home", "About", "Skills", "Projects", "Creative", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-muted-foreground hover:text-lone-primary transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="text-muted-foreground/60">
              <p>&copy; 2025 Gana Teju. Crafted with passion and precision.</p>
              <p className="text-sm mt-2">Built with React, Tailwind CSS, and a love for clean code.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
