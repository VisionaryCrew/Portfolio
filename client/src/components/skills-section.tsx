import { useEffect, useRef, useState } from "react";
import { Settings, Gavel, Lightbulb } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface Skill {
  name: string;
  level: number;
  icon: string;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);

  const skillCategories: SkillCategory[] = [
    {
      title: "Core Engineering",
      icon: <Settings className="h-6 w-6" />,
      skills: [
        { name: "JavaScript/TypeScript", level: 95, icon: "⚡", color: "from-yellow-400 to-yellow-600" },
        { name: "Python", level: 90, icon: "🐍", color: "from-blue-400 to-blue-600" },
        { name: "Database Systems", level: 85, icon: "🗄️", color: "from-green-400 to-green-600" },
        { name: "System Architecture", level: 88, icon: "🏗️", color: "from-purple-400 to-purple-600" },
      ],
    },
    {
      title: "Tech Stack & Tools",
      icon: <Gavel className="h-6 w-6" />,
      skills: [
        { name: "React/Next.js", level: 92, icon: "⚛️", color: "from-cyan-400 to-blue-500" },
        { name: "Node.js/Express", level: 88, icon: "🟢", color: "from-green-500 to-green-600" },
        { name: "Cloud Services", level: 82, icon: "☁️", color: "from-orange-400 to-red-500" },
        { name: "DevOps & CI/CD", level: 78, icon: "🔧", color: "from-blue-500 to-indigo-600" },
      ],
    },
    {
      title: "Mindset & Thinking",
      icon: <Lightbulb className="h-6 w-6" />,
      skills: [
        { name: "Strategic Thinking", level: 95, icon: "♟️", color: "from-lone-primary to-orange-500" },
        { name: "Leadership", level: 90, icon: "👥", color: "from-green-400 to-emerald-500" },
        { name: "Problem Solving", level: 93, icon: "🧩", color: "from-pink-400 to-purple-500" },
        { name: "Innovation", level: 87, icon: "🚀", color: "from-red-400 to-pink-500" },
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate skills progressively
          setTimeout(() => {
            skillCategories.forEach((category, categoryIndex) => {
              category.skills.forEach((skill, skillIndex) => {
                setTimeout(() => {
                  setAnimatedSkills(prev => new Set(Array.from(prev).concat(`${categoryIndex}-${skillIndex}`)));
                }, (categoryIndex * 200) + (skillIndex * 100));
              });
            });
          }, 500);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="lone-section-padding bg-muted/30"
    >
      <div className="lone-container">
        <div className="text-center mb-16">
          <h2 className="lone-heading mb-4">
            Technical <span className="text-lone-primary">Arsenal</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit forged through years of passionate development and continuous learning
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`space-y-6 transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${categoryIndex * 200}ms` }}
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-lone-primary/20 flex items-center justify-center">
                  <div className="text-lone-primary">
                    {category.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="skill-item p-4 rounded-lg lone-card backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="flex items-center space-x-3">
                        <span className="text-lg">{skill.icon}</span>
                        <span className="text-foreground">{skill.name}</span>
                      </span>
                      <span className="text-lone-primary font-bold">{skill.level}%</span>
                    </div>
                    <div className="relative">
                      <Progress 
                        value={animatedSkills.has(`${categoryIndex}-${skillIndex}`) ? skill.level : 0}
                        className="h-2"
                      />
                      <div 
                        className={`absolute inset-0 h-2 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out ${
                          animatedSkills.has(`${categoryIndex}-${skillIndex}`) ? 'lone-glow' : ''
                        }`}
                        style={{ 
                          width: animatedSkills.has(`${categoryIndex}-${skillIndex}`) ? `${skill.level}%` : '0%'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
