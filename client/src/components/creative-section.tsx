import { useEffect, useRef, useState } from "react";
import { Feather, Music, Dumbbell, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CreativeItem {
  title: string;
  description: string;
}

interface CreativeCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  items: CreativeItem[];
}

export default function CreativeSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const creativeCategories: CreativeCategory[] = [
    {
      title: "Poetry",
      icon: <Feather className="h-6 w-6" />,
      color: "from-purple-400/20 to-pink-400/20",
      items: [
        {
          title: "The Lone Wolf's Code",
          description: "A Tribute to the Silent Builders",
        },
        {
          title: "Calculus of Love",
          description: "Where engineering meets intimacy",
        },
        {
          title: "Fire Hidden",
          description: "This one's about the burnout before the breakthrough",
        },
      ],
    },
    {
      title: "Songwriting",
      icon: <Music className="h-6 w-6" />,
      color: "from-blue-400/20 to-cyan-400/20",
      items: [
        { title: "Blackhole", description: "Anthem for Silent Builders" },
        { title: "Bas Ek Nazar", description: "Hinglish Love Song" },
        { title: "Main Hi Tho Huen", description: "Self Love Song" },
      ],
    },
    {
      title: "Fitness",
      icon: <Dumbbell className="h-6 w-6" />,
      color: "from-green-400/20 to-emerald-400/20",
      items: [
        {
          title: "Basketball",
          description: "Rhythm, resilience, and fast breaks through chaos",
        },
        {
          title: "Taekwondo",
          description: "Precision forged in silence, power guided by control",
        },
        {
          title: "Calisthenics",
          description: "Discipline sculpted through gravity",
        },
      ],
    },
    {
      title: "Stargazing",
      icon: <Star className="h-6 w-6" />,
      color: "from-lone-primary/20 to-yellow-400/20",
      items: [
        { title: "Terrace Nights", description: "Watching the sky unfold above city lights" },
        {
          title: "Moon & Planet Trails",
          description: "Tracking phases and movements in familiar skies",
        },
        {
          title: "Myth & Cosmos",
          description: "Blending Indian lore with celestial wonder",
        },
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="creative"
      ref={sectionRef}
      className="lone-section-padding bg-muted/30"
    >
      <div className="lone-container">
        <div className="text-center mb-16">
          <h2 className="lone-heading mb-4">
            Inner <span className="text-lone-primary">World</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Beyond code lies creativity - exploring the depths of imagination
            and human expression
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {creativeCategories.map((category, index) => (
            <Card
              key={category.title}
              className={`creative-card lone-card hover:scale-105 transition-all duration-300 border-0 group ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardHeader className="text-center pb-6">
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                >
                  <div className="text-lone-primary">{category.icon}</div>
                </div>
                <CardTitle className="text-xl text-foreground">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                {category.items.map((item) => (
                  <div
                    key={item.title}
                    className="p-3 rounded-lg bg-background/50"
                  >
                    <div className="font-medium text-foreground">
                      {item.title}
                    </div>
                    <div className="text-xs opacity-60">{item.description}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
