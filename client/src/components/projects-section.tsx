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
  liveUrl: string;
  githubUrl: string;
}

export default function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const projects: Project[] = [
    {
      title: "Analytics Dashboard",
      description: "A comprehensive real-time analytics platform with interactive charts, custom filters, and AI-powered insights.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: [
        { name: "React", icon: "⚛️", color: "text-cyan-400" },
        { name: "Node.js", icon: "🟢", color: "text-green-400" },
        { name: "MongoDB", icon: "🍃", color: "text-green-500" },
      ],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "E-commerce Platform",
      description: "A full-featured e-commerce solution with payment integration, inventory management, and user authentication.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: [
        { name: "Next.js", icon: "▲", color: "text-white" },
        { name: "Stripe", icon: "💳", color: "text-purple-400" },
        { name: "Firebase", icon: "🔥", color: "text-orange-400" },
      ],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Social Media App",
      description: "A modern social networking app with real-time messaging, story features, and advanced privacy controls.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: [
        { name: "React Native", icon: "📱", color: "text-blue-400" },
        { name: "Socket.io", icon: "⚡", color: "text-yellow-400" },
        { name: "AWS", icon: "☁️", color: "text-orange-400" },
      ],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "AI Assistant Platform",
      description: "An intelligent assistant with natural language processing, task automation, and machine learning capabilities.",
      image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: [
        { name: "Python", icon: "🐍", color: "text-yellow-400" },
        { name: "TensorFlow", icon: "🧠", color: "text-orange-400" },
        { name: "OpenAI", icon: "🤖", color: "text-green-400" },
      ],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Blockchain Platform",
      description: "A decentralized platform for smart contracts, token creation, and blockchain-based transactions.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: [
        { name: "Solidity", icon: "💎", color: "text-purple-400" },
        { name: "Web3.js", icon: "🌐", color: "text-blue-400" },
        { name: "IPFS", icon: "🔗", color: "text-green-400" },
      ],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "DevOps Platform",
      description: "A comprehensive DevOps solution with CI/CD pipelines, monitoring, and automated deployment capabilities.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: [
        { name: "Docker", icon: "🐳", color: "text-blue-400" },
        { name: "Kubernetes", icon: "☸️", color: "text-blue-500" },
        { name: "Jenkins", icon: "🔧", color: "text-red-400" },
      ],
      liveUrl: "#",
      githubUrl: "#",
    },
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
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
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
