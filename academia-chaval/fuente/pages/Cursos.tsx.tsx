import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Users, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Cursos = () => {
  const cursos = [
    {
      id: 1,
      title: "Creación de Contenido con IA",
      description: "Aprende a crear contenido viral usando herramientas de inteligencia artificial",
      duration: "8 semanas",
      students: 150,
      rating: 4.9,
      image: "🎨",
    },
    {
      id: 2,
      title: "Edición de Video Profesional",
      description: "Domina la edición de video con IA para crear contenido de alta calidad",
      duration: "6 semanas",
      students: 120,
      rating: 4.8,
      image: "🎬",
    },
    {
      id: 3,
      title: "Marketing Digital con IA",
      description: "Estrategias avanzadas de marketing usando inteligencia artificial",
      duration: "10 semanas",
      students: 200,
      rating: 5.0,
      image: "📱",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
              Nuestros Cursos
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Accede a todos los cursos con un único pago y aprende a tu ritmo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cursos.map((curso, index) => (
              <Card 
                key={curso.id} 
                className="border-primary/20 hover:border-primary/40 transition-all hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="text-6xl mb-4 text-center">{curso.image}</div>
                  <CardTitle className="text-2xl">{curso.title}</CardTitle>
                  <CardDescription>{curso.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{curso.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{curso.students} estudiantes</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-semibold">{curso.rating}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-primary hover:bg-primary/90 glow-red">
                    Ver Curso
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Card className="border-accent/20 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5">
              <CardHeader>
                <CardTitle className="text-3xl">💎 Acceso Premium</CardTitle>
                <CardDescription className="text-lg">
                  Obtén acceso a todos los cursos y recursos con un único pago
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-accent mb-4">
                  S/ 299 <span className="text-lg font-normal text-muted-foreground">pago único</span>
                </div>
                <ul className="text-left max-w-md mx-auto space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    ✅ Acceso de por vida a todos los cursos
                  </li>
                  <li className="flex items-center gap-2">
                    ✅ Asistente IA integrado
                  </li>
                  <li className="flex items-center gap-2">
                    ✅ Certificados de finalización
                  </li>
                  <li className="flex items-center gap-2">
                    ✅ Soporte prioritario
                  </li>
                </ul>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground glow-gold">
                  Inscribirme Ahora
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

export default Cursos;
