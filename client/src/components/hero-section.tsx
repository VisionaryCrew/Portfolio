import { useEffect, useState } from "react";
import { Github, Linkedin, Twitter, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Chen";

  useEffect(() => {
    let i = 0;
    const typeTimer = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typeTimer);
      }
    }, 150);

    return () => clearInterval(typeTimer);
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 lone-bg-gradient dark:lone-bg-gradient opacity-50" />
      
      <div className="lone-container relative z-10">
        <div className="text-center space-y-8 animate-lone-fadeInUp">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-bold text-foreground">
              Alex{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lone-primary to-lone-amber">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </h1>
            <p className="lone-subheading text-muted-foreground">
              Full Stack Developer & Creative Visionary
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Crafting digital experiences that bridge the gap between innovative technology and human connection. 
              I lead with vision, code with purpose, and create with soul.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 pt-8">
            <Button
              variant="ghost"
              size="icon"
              className="lone-card hover:bg-lone-primary/20 transition-all duration-300 hover:scale-110 animate-lone-pulse"
              asChild
            >
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-6 w-6" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lone-card hover:bg-lone-primary/20 transition-all duration-300 hover:scale-110"
              asChild
            >
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-6 w-6" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lone-card hover:bg-lone-primary/20 transition-all duration-300 hover:scale-110"
              asChild
            >
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <Twitter className="h-6 w-6" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lone-card hover:bg-lone-primary/20 transition-all duration-300 hover:scale-110"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Mail className="h-6 w-6" />
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <Button
              variant="ghost"
              size="icon"
              onClick={scrollToAbout}
              className="animate-bounce hover:text-lone-primary transition-colors"
            >
              <ChevronDown className="h-8 w-8" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
