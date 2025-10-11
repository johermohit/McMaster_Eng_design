import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Wrench, Lightbulb } from "lucide-react";

const impacts = [
  {
    icon: BookOpen,
    title: "Research & Scholarship",
    description: "Pioneering studies on inclusive pedagogy and equity-based design thinking in engineering education.",
  },
  {
    icon: Users,
    title: "Community Engagement",
    description: "Collaborating with healthcare partners, patient advisors, and community organizations.",
  },
  {
    icon: Wrench,
    title: "Workshops & Courses",
    description: "Student-centered learning experiences integrating empathy and design thinking principles.",
  },
  {
    icon: Lightbulb,
    title: "Design Projects",
    description: "Real-world community-based projects addressing complex healthcare and social challenges.",
  },
];

const ImpactGrid = () => {
  return (
    <section id="matter" className="py-20 bg-gradient-to-b from-background to-secondary/20 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
            Why does it matter?
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
            Our work creates meaningful impact across multiple dimensions of engineering education
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {impacts.map((impact, index) => {
              const Icon = impact.icon;
              return (
                <Card
                  key={impact.title}
                  className="p-8 hover:shadow-elegant transition-all duration-500 group cursor-pointer animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {impact.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {impact.description}
                      </p>
                      <Button variant="ghost" className="p-0 h-auto text-primary hover:text-accent">
                        Read More →
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactGrid;
