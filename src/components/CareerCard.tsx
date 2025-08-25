import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface CareerCardProps {
  title: string;
  description: string;
  buttonText?: string;
  buttonLink?: string;
  icon?: React.ReactNode;
}

export const CareerCard = ({ 
  title, 
  description, 
  buttonText = "Comece agora",
  buttonLink = "#",
  icon 
}: CareerCardProps) => {
  return (
    <Card className="career-card bg-card-gradient border border-border p-6 shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2 group">
      <div className="flex flex-col h-full">
        {icon && (
          <div className="flex items-center justify-center w-12 h-12 bg-primary/20 rounded-lg mb-4 group-hover:bg-primary/30 transition-colors duration-300">
            {icon}
          </div>
        )}
        
        <h3 className="text-xl font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">
          {description}
        </p>
        
        <Button 
          variant="cta" 
          size="lg" 
          className="w-full mt-auto"
          onClick={() => window.open(buttonLink, '_blank')}
        >
          {buttonText}
        </Button>
      </div>
    </Card>
  );
};