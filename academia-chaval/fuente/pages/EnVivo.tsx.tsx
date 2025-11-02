import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Youtube, Facebook } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const EnVivo = () => {
  const eventos = [
    {
      id: 1,
      title: "Masterclass: IA para Creadores de Contenido",
      date: "15 de Marzo, 2025",
      time: "20:00 PM",
      platform: "YouTube",
      icon: <Youtube className="h-5 w-5" />,
      color: "primary",
    },
    {
      id: 2,
      title: "Q&A: Respuestas en Vivo",
      date: "22 de Marzo, 2025",
      time: "19:00 PM",
      platform: "Facebook",
      icon: <Facebook className="h-5 w-5" />,
      color: "secondary",
    },
    {
      id: 3,
      title: "Workshop: Edición con IA",
      date: "29 de Marzo, 2025",
      time: "20:00 PM",
      platform: "YouTube",
      icon: <Youtube className="h-5 w-5" />,
      color: "primary",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
              📅 Calendario de Transmisiones
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Únete a nuestras transmisiones en vivo y aprende en tiempo real
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {eventos.map((evento, index) => (
              <Card 
                key={evento.id}
                className={`border-${evento.color}/20 hover:border-${evento.color}/40 transition-all animate-fade-in`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2">{evento.title}</CardTitle>
                      <CardDescription className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{evento.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{evento.time}</span>
                        </div>
                      </CardDescription>
                    </div>
                    <div className={`p-3 bg-${evento.color} rounded-lg`}>
                      {evento.icon}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4">
                    <Button 
                      className={`flex-1 bg-${evento.color} hover:bg-${evento.color}/90`}
                    >
                      Activar Recordatorio
                    </Button>
                    <Button variant="outline">
                      Ver en {evento.platform}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Card className="border-accent/20 bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardHeader>
                <CardTitle className="text-2xl">¿No quieres perderte ninguna transmisión?</CardTitle>
                <CardDescription>
                  Activa las notificaciones y recibe recordatorios antes de cada evento
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Activar Notificaciones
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

export default EnVivo;
