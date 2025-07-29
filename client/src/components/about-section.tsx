import { useEffect, useRef, useState } from "react";

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="lone-section-padding relative"
    >
      <div className="lone-container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <h2 className="lone-heading">
              About <span className="text-lone-primary">Me</span>
            </h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a passionate full-stack developer who believes in the power of technology to transform ideas into reality. 
                With a background in both technical leadership and creative problem-solving, I approach each project as an 
                opportunity to push boundaries and create meaningful digital experiences. My journey spans from building 
                scalable web applications to exploring the intersection of art and code through creative programming.
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center p-4 rounded-lg lone-card backdrop-blur-sm">
                <div className="text-2xl font-bold text-lone-primary">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center p-4 rounded-lg lone-card backdrop-blur-sm">
                <div className="text-2xl font-bold text-lone-primary">50+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div className="text-center p-4 rounded-lg lone-card backdrop-blur-sm">
                <div className="text-2xl font-bold text-lone-primary">15+</div>
                <div className="text-sm text-muted-foreground">Technologies</div>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative">
              {/* Professional photo placeholder with atmospheric frame */}
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-lone-midnight/40 to-lone-primary/20 p-1">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800"
                  alt="Alex Chen - Professional Developer Portrait"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              {/* Floating accent elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-lone-primary/30 rounded-full animate-lone-float" />
              <div
                className="absolute -bottom-6 -left-6 w-12 h-12 bg-blue-400/20 rounded-full animate-lone-float"
                style={{ animationDelay: "2s" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
