import { Button } from "@/components/ui/button";
import { CareerCard } from "@/components/CareerCard";
import { PromoBanner } from "@/components/PromoBanner";
import heroImage from "@/assets/hero-image.jpg";
import { 
  Monitor, 
  Headphones, 
  Phone, 
  Keyboard, 
  Palette,
  Users,
  TrendingUp,
  Shield
} from "lucide-react";

const Index = () => {
  const careers = [
    {
      title: "Pacote Office / Informática Básica",
      description: "Domine Word, Excel e PowerPoint de forma prática, aprenda as ferramentas mais pedidas pelas empresas e conquiste sua vaga rapidamente.",
      icon: <Monitor className="w-6 h-6 text-primary" />,
      buttonLink: "https://go.hotmart.com/Y101542740I"
    },
    {
      title: "Assistente Virtual / Trabalho Remoto", 
      description: "Aprenda a trabalhar de qualquer lugar prestando serviços administrativos, organização de agenda, suporte a clientes e gestão de tarefas. Torne-se indispensável para empresas e empreendedores que precisam de ajuda online",
      icon: <Headphones className="w-6 h-6 text-primary" />,
      buttonLink: "https://go.hotmart.com/K101543620F"
    },
    {
      title: "Marketing Digital / Social Media",
      description: "Domine vendas online, criação de conteúdo e gestão de redes sociais, aplicando o Marketing Invisível para transformar produtos físicos e digitais em lucros reais todos os dias.",
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      buttonLink: "https://kiwify.app/8Rj75xp?afid=ArZYS7kH"
    },
    {
      title: "Edição de Vídeo / Conteúdo Digital",
      description: "Aprenda a criar vídeos para Reels, TikTok e YouTube, do básico à edição avançada, utilizando ferramentas acessíveis e técnicas profissionais. Desenvolva habilidades que estão em alta demanda para mídia social e marketing digital, prontas para gerar renda como freelancer ou trabalho remoto.",
      icon: <Keyboard className="w-6 h-6 text-primary" />,
      buttonLink: "https://kiwify.app/ciMRR7r?afid=lhOavikz"
    },
    {
      title: "Design / Canva / Reels",
      description: "Crie conteúdo digital que empresas e freelancers precisam. Domine ferramentas de design e produza materiais visuais impactantes para redes sociais e marketing.",
      icon: <Palette className="w-6 h-6 text-primary" />,
      buttonLink: "https://go.hotmart.com/J79442737M"
    },
    {
    title: "Programação / Desenvolvedor Web",
    description: "Aprenda a programar e desenvolver sites, aplicativos e soluções digitais do zero, mesmo sem experiência prévia. Domine HTML, CSS, JavaScript e frameworks populares para criar projetos reais e se preparar para o mercado de trabalho remoto.",
    icon: <Phone className="w-6 h-6 text-primary" />, // você pode escolher outro ícone se quiser
    buttonLink: "https://seulink.com/transcricao"
    }
  ];

  const stats = [
    { number: "1.000+", label: "Pessoas já começaram suas carreiras online" },
    { number: "5", label: "Habilidades essenciais para o mercado" },
    { number: "100%", label: "Foco em resultados práticos" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Promo Banner */}
      <PromoBanner />

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5"></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Escolha sua{" "}
                <span className="bg-hero-gradient bg-clip-text text-transparent">
                  carreira
                </span>{" "}
                e comece a trabalhar de casa em{" "}
                <span className="bg-hero-gradient bg-clip-text text-transparent">
                  poucos dias
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Rápido, acessível e feito para quem quer resultados reais trabalhando de casa
              </p>
              
              <Button 
                variant="hero" 
                size="lg" 
                className="text-lg px-8 py-6 mb-8"
                onClick={() => document.getElementById('careers')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Veja as opções e dê o primeiro passo na sua nova carreira
              </Button>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="Pessoa trabalhando de casa com laptop"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 px-4 bg-secondary/50">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-primary" />
              <span className="text-lg font-semibold text-foreground">Mais de 1.000 pessoas já começaram suas carreiras online com essas habilidades</span>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-lg font-semibold text-foreground">Plataformas confiáveis, aprendizado rápido e objetivo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Career Options */}
      <section id="careers" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Escolha a Carreira que Combina com Você
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cada habilidade foi pensada para te preparar rapidamente para o mercado de trabalho remoto
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {careers.map((career, index) => (
              <CareerCard
                key={index}
                title={career.title}
                description={career.description}
                icon={career.icon}
                buttonLink={career.buttonLink}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center mb-6">
            <TrendingUp className="w-12 h-12 text-primary mr-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Não Perca Tempo
            </h2>
          </div>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Escolha sua carreira agora e comece a trabalhar de casa. Descubra a habilidade que combina com você hoje mesmo.
          </p>
          
          <Button 
            variant="hero" 
            size="lg" 
            className="text-lg px-12 py-6"
            onClick={() => document.getElementById('careers')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Escolha Sua Carreira Agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-secondary/30 border-t border-border">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Catálogo de Carreiras Rápidas
            </h3>
            <p className="text-muted-foreground">
              Transformando vidas através do trabalho remoto
            </p>
          </div>
          
          <div className="border-t border-border pt-6">
            <p className="text-sm text-muted-foreground mb-2">
              © 2025 Catálogo de Carreiras Rápidas. Todos os direitos reservados.
            </p>
            <p className="text-sm text-muted-foreground">
              Todas as oportunidades de aprendizado são oferecidas por plataformas confiáveis.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;