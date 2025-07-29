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
    {
      title: "Fire Hidden",
      subtitle: "Resilience in Stillness",
      gradient: "from-amber-50/10 to-orange-50/10 dark:from-amber-900/10 dark:to-orange-900/10",
      borderColor: "border-amber-200/20 dark:border-amber-700/20",
      subtitleColor: "text-amber-600 dark:text-amber-300",
      verses: [
        "Like a lamp with no light to shine,\nI sit here, waiting for something to start.\nA clock with no hands, lost in time,\nStaring at the ceiling, a heavy heart.",
        "The fire’s not gone, it’s hiding somewhere,\nI’ve searched and searched, but it’s hard to find.\nI’m closer now, I can feel it in the air,\nA little more effort, and it will ignite my mind.",
      ],
    },
    {
      title: "Cycles and Pages",
      subtitle: "Breaking Loops, Finding Vision",
      gradient: "from-purple-50/10 to-indigo-50/10 dark:from-purple-900/10 dark:to-indigo-900/10",
      borderColor: "border-purple-200/20 dark:border-purple-700/20",
      subtitleColor: "text-purple-600 dark:text-purple-300",
      verses: [
        "I sit, watching the minutes slip like sand\nthrough my fingers,\nwondering how it all disappeared—\nwhat did I do? Where did it go?",
        "But outside, the sky unfolds like an open page—\nmaybe even I, lost in cycles, can find a way.\nFragments of a world I thought was gone,\nrising, piece by piece, into something whole.",
      ],
    },
    {
      title: "No One’s Coming",
      subtitle: "Reality Check",
      gradient: "from-red-50/10 to-gray-50/10 dark:from-red-900/10 dark:to-gray-900/10",
      borderColor: "border-red-200/20 dark:border-gray-700/20",
      subtitleColor: "text-red-600 dark:text-gray-300",
      verses: [
        "No one’s coming to fix your ass,\nGet up now, or watch your future pass.\nThe world doesn’t care if you’re stuck in your head,\nMove now, or be left for dead.",
        "The bed’s not your friend, it’s a tomb in disguise,\nA place that lulls, while your future dies.\nRest is for those who battle and fight,\nRegret will crush you, day and night.",
      ],
    },
    {
      title: "Calculus of Love",
      subtitle: "Tech x Emotion",
      gradient: "from-cyan-50/10 to-pink-50/10 dark:from-cyan-900/10 dark:to-pink-900/10",
      borderColor: "border-cyan-200/20 dark:border-cyan-700/20",
      subtitleColor: "text-cyan-600 dark:text-pink-300",
      verses: [
        "In the curve of your smile, I find my domain,\nA function so pure, it’s beyond any plane.",
        "In your embrace, I integrate time,\nA series of moments, both infinite and prime.",
        "You’re my derivative, my change in the frame,\nIn the calculus of life, I’ll never be the same.",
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
