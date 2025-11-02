import { Button } from "@/components/ui/button";
import { Sparkles, Play } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-dark text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl animate-glow" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium">Aprende con Inteligencia Artificial</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent">
            👋 Bienvenido a la Academia Masterclass Chaval_10
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-slide-up max-w-3xl mx-auto" style={{ animationDelay: "0.2s" }}>
            Aprende a crear contenido con <span className="text-accent font-semibold">Inteligencia Artificial</span> y lleva tu creatividad al siguiente nivel
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <Link to="/auth">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white glow-red text-lg px-8 py-6">
                <Play className="mr-2 h-5 w-5" />
                Comenzar Ahora
              </Button>
            </Link>
            <Link to="/cursos">
              <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 text-white text-lg px-8 py-6">
                Ver Cursos
              </Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <div className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-lg p-6 hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🎓</div>
              <h3 className="text-xl font-semibold mb-2">Cursos Completos</h3>
              <p className="text-gray-400">Accede a todos los cursos con un solo pago</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-secondary/20 rounded-lg p-6 hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🤖</div>
              <h3 className="text-xl font-semibold mb-2">IA Integrada</h3>
              <p className="text-gray-400">Asistente inteligente en cada curso</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-accent/20 rounded-lg p-6 hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">📺</div>
              <h3 className="text-xl font-semibold mb-2">En Vivo</h3>
              <p className="text-gray-400">Transmisiones y eventos especiales</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
