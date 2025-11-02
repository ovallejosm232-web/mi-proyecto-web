import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

const Servicios = () => {
  const { toast } = useToast();

  const servicios = [
    {
      id: 1,
      name: "Netflix Premium",
      description: "Cuenta premium compartida",
      price: 25,
      icon: "📺",
    },
    {
      id: 2,
      name: "Disney+ Plus",
      description: "Acceso completo a Disney+",
      price: 20,
      icon: "🎬",
    },
    {
      id: 3,
      name: "Canva Pro",
      description: "Diseño profesional ilimitado",
      price: 30,
      icon: "🎨",
    },
    {
      id: 4,
      name: "ChatGPT Plus",
      description: "IA avanzada para tus proyectos",
      price: 40,
      icon: "🤖",
    },
    {
      id: 5,
      name: "Spotify Premium",
      description: "Música sin anuncios",
      price: 15,
      icon: "🎵",
    },
    {
      id: 6,
      name: "IPTV Premium",
      description: "Miles de canales en vivo",
      price: 35,
      icon: "📡",
    },
  ];

  const handleAddToCart = (servicio: typeof servicios[0]) => {
    toast({
      title: "Producto agregado",
      description: `${servicio.name} ha sido agregado al carrito. Te contactaremos por WhatsApp.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-blue bg-clip-text text-transparent">
              Servicios Digitales
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Accede a las mejores plataformas digitales a precios accesibles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicios.map((servicio, index) => (
              <Card 
                key={servicio.id}
                className="border-secondary/20 hover:border-secondary/40 transition-all hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="text-5xl mb-3 text-center">{servicio.icon}</div>
                  <CardTitle className="text-xl">{servicio.name}</CardTitle>
                  <CardDescription>{servicio.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-secondary">
                    S/ {servicio.price}
                    <span className="text-sm font-normal text-muted-foreground ml-2">/mes</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full bg-secondary hover:bg-secondary/90 glow-blue"
                    onClick={() => handleAddToCart(servicio)}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Agregar al Carrito
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="border-secondary/20 bg-secondary/5">
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4">
                  📱 Una vez agregues un producto, nos pondremos en contacto contigo por WhatsApp
                </p>
                <Button className="bg-green-500 hover:bg-green-600">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Ver mi Carrito
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Servicios;
