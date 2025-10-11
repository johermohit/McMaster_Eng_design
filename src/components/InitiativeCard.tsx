import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface InitiativeCardProps {
  title: string;
  description: string;
  image: string;
  highlights?: string[];
}

const InitiativeCard = ({ title, description, image, highlights }: InitiativeCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-elegant transition-all duration-500 group animate-scale-in">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-6">
          {description}
        </p>
        {highlights && highlights.length > 0 && (
          <ul className="space-y-2 mb-6">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-primary mt-1">•</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}
        <Button variant="ghost" className="text-primary hover:text-accent p-0 h-auto">
          Learn More →
        </Button>
      </div>
    </Card>
  );
};

export default InitiativeCard;
