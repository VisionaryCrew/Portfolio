import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Poem {
  title: string;
  subtitle: string;
  verses: string[];
  gradient: string;
  borderColor: string;
  subtitleColor: string;
}

export default function PoetrySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const poems: Poem[] = [
    {
      title: "Digital Dreams",
      subtitle: "Modern Tech Reflection",
      gradient: "from-amber-50/10 to-orange-50/10 dark:from-amber-900/10 dark:to-orange-900/10",
      borderColor: "border-amber-200/20 dark:border-amber-700/20",
      subtitleColor: "text-amber-600 dark:text-amber-300",
      verses: [
        "In the glow of midnight screens,\nWhere silicon thoughts convene,\nI find myself between the lines\nOf code that dreams and code that shines.",
        "Each function call, a whispered prayer,\nEach loop, a dance beyond compare,\nIn this electric symphony\nLives my digital identity.",
      ],
    },
    {
      title: "Code & Soul",
      subtitle: "Art Meets Logic",
      gradient: "from-blue-50/10 to-purple-50/10 dark:from-blue-900/10 dark:to-purple-900/10",
      borderColor: "border-blue-200/20 dark:border-blue-700/20",
      subtitleColor: "text-blue-600 dark:text-blue-300",
      verses: [
        "Between the brackets and the braces,\nIn algorithms' sacred spaces,\nLives a poet's beating heart\nMaking logic into art.",
        "Variables hold more than data,\nObjects carry dreams that matter,\nIn each commit, a story told\nOf futures bright and pasts made bold.",
      ],
    },
    {
      title: "Midnight Musings",
      subtitle: "Late Night Contemplations",
      gradient: "from-purple-50/10 to-pink-50/10 dark:from-purple-900/10 dark:to-pink-900/10",
      borderColor: "border-purple-200/20 dark:border-purple-700/20",
      subtitleColor: "text-purple-600 dark:text-purple-300",
      verses: [
        "When the world sleeps and screens glow bright,\nI code through the endless night,\nFinding truths in terminal windows\nWhere only passion truly knows.",
        "The cursor blinks like a heartbeat,\nMarking time both bitter and sweet,\nIn solitude I find my voice\nIn every calculated choice.",
      ],
    },
    {
      title: "The Lone Wolf's Code",
      subtitle: "Leadership & Solitude",
      gradient: "from-green-50/10 to-emerald-50/10 dark:from-green-900/10 dark:to-emerald-900/10",
      borderColor: "border-green-200/20 dark:border-green-700/20",
      subtitleColor: "text-green-600 dark:text-green-300",
      verses: [
        "In the silence before dawn,\nWhere ideas are born and drawn,\nA lone wolf codes with fierce intent\nBuilding dreams from silicon.",
        "Leadership isn't always loud,\nSometimes it's coding proud\nIn solitary moments when\nVision transcends the now and then.",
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="poetry"
      ref={sectionRef}
      className="lone-section-padding"
    >
      <div className="lone-container">
        <div className="text-center mb-16">
          <h2 className="lone-heading mb-4">
            Written <span className="text-lone-primary">Soul</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Where code meets poetry, and logic dances with emotion
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {poems.map((poem, index) => (
              <Card
                key={poem.title}
                className={`poem-card rounded-2xl backdrop-blur-sm border overflow-hidden hover:scale-105 transition-all duration-300 ${poem.gradient} ${poem.borderColor} ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl text-foreground mb-2">{poem.title}</CardTitle>
                  <div className={`text-sm font-medium ${poem.subtitleColor}`}>
                    {poem.subtitle}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  {poem.verses.map((verse, verseIndex) => (
                    <p key={verseIndex} className="italic text-sm md:text-base whitespace-pre-line">
                      "{verse}"
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
