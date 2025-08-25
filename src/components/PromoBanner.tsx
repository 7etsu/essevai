import { Button } from "@/components/ui/button";

interface PromoBannerProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  isVisible?: boolean;
}

export const PromoBanner = ({ 
  title = "🔥 Oferta Limitada - 40% OFF em todas as carreiras",
  description = "Aproveite essa oportunidade única e transforme sua vida profissional",
  buttonText = "Aproveitar Agora",
  buttonLink = "#",
  isVisible = true 
}: PromoBannerProps) => {
  if (!isVisible) return null;

  return (
    /* 
      Aqui você pode colocar promoções como desconto de 40% ou prazo limitado
      Para esconder o banner, defina isVisible={false} no componente pai
      Para editar o conteúdo, modifique as props title, description, buttonText, buttonLink
    */
    <div className="promo-banner bg-hero-gradient py-4 px-4 text-center shadow-glow">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h2 className="text-lg md:text-xl font-bold text-primary-foreground mb-1">
              {title}
            </h2>
            <p className="text-primary-foreground/90 text-sm md:text-base">
              {description}
            </p>
          </div>
          
          <Button 
            variant="outline" 
            size="lg"
            className="bg-white/10 text-primary-foreground border-white/30 hover:bg-white/20 hover:scale-105 transition-all duration-300 whitespace-nowrap"
            onClick={() => window.open(buttonLink, '_blank')}
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  );
};