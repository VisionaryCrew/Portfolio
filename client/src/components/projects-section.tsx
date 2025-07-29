import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: { name: string; icon: string; color: string }[];
  Doc : string;
  githubUrl: string;
}

export default function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const projects: Project[] = [
    {
      title: "AeroToroid — Donut-Shaped Drone",
      description: "A futuristic aerodynamic drone design blending stability, style, and silent flight — an experimental leap toward next-gen flight physics.",
      image: "/public/assets/Aerotoroid.png",
      technologies: [
        { name: "Fusion 360", icon: "🛠️", color: "text-gray-500" },
        { name: "Control Systems", icon: "🎛️", color: "text-orange-500" },
        { name: "Embedded Logic", icon: "🧠", color: "text-green-500" },
      ],
      Doc : "/public/assets/Drone-Hard.pdf", // Replace later
      githubUrl:"#"
    },
    {
      title: "MTPC — Educational Reform Model",
      description: "A strategic education framework: Mentor, Transform, Practice, Credit. Built to spark thinking, action, and impact in broken learning systems.",
      image: "/public/assets/MPTC.png",
      technologies: [
        { name: "Strategic Design", icon: "🎯", color: "text-red-500" },
        { name: "Systems Thinking", icon: "🧠", color: "text-blue-500" },
        { name: "Content Curation", icon: "📚", color: "text-yellow-500" },
      ],
      Doc: "/public/assets/MTPC.pdf",
      githubUrl: "#",
    },
    {
      title: "LUMINA — DNA-Inspired Light Computing",
      description: "A conceptual model exploring biophotonics and DNA-inspired architectures for light-based computation — thinking beyond silicon.",
      image: "/public/assets/LUMINA.png",
      technologies: [
        { name: "Biophotonics", icon: "💡", color: "text-pink-500" },
        { name: "DNA Logic", icon: "🧬", color: "text-purple-500" },
        { name: "Poetic Algorithms", icon: "🪶", color: "text-indigo-500" },
      ],
      Doc : "/public/assets/LUMINA.pdf",
      githubUrl: "#",
    },
    {
      title: "BuddyCode — Logic-First AI Interpreter",
      description: "An AI tool that interprets code via logic, not assumptions — built to sharpen human creativity, not replace it. Where logic meets philosophy.",
      image: "/public/assets/BuddyCode.png",
      technologies: [
        { name: "Python", icon: "🐍", color: "text-yellow-400" },
        { name: "Custom Logic Engine", icon: "⚙️", color: "text-gray-600" },
        { name: "First Principles", icon: "🪞", color: "text-slate-500" },
      ],
      Doc: "#",
      githubUrl: "#",
    }
  ];


  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="lone-section-padding"
    >
      <div className="lone-container">
        <div className="text-center mb-16">
          <h2 className="lone-heading mb-4">
            Featured <span className="text-lone-primary">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of technical excellence and creative vision brought to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className={`group project-card lone-card hover:scale-105 transition-all duration-300 border-0 overflow-hidden ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-6 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} Preview`}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech.name}
                      variant="secondary"
                      className="lone-card text-xs flex items-center space-x-1"
                    >
                      <span className={tech.color}>{tech.icon}</span>
                      <span>{tech.name}</span>
                    </Badge>
                  ))}
                </div>
                <div className="flex space-x-4 pt-4">
                  <Button
                    size="sm"
                    className="lone-button flex items-center space-x-2"
                    asChild
                  >
                    <a href={project.Doc} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      <span>Read Doc</span>
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center space-x-2 hover:bg-lone-primary/20 border-lone-primary/30"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      <span>Code</span>
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
