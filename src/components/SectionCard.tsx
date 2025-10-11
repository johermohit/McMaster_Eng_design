import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface SectionCardProps {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}

const SectionCard = ({ id, title, children, className = "" }: SectionCardProps) => {
  return (
    <section id={id} className={`py-20 scroll-mt-20 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
            {title}
          </h2>
          <Card className="p-8 md:p-12 shadow-elegant hover:shadow-glow transition-all duration-500 animate-scale-in">
            <div className="text-lg leading-relaxed text-foreground/90">
              {children}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SectionCard;
