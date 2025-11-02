import { Facebook, Youtube, Instagram, Send, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-dark text-white py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="animate-fade-in">
            <h3 className="text-xl font-bold mb-4 text-accent">Academia Masterclass Chaval_10</h3>
            <p className="text-gray-300 mb-4">
              Aprende a crear contenido con Inteligencia Artificial y lleva tu creatividad al siguiente nivel.
            </p>
          </div>

          <div className="animate-fade-in">
            <h4 className="font-semibold mb-4 text-accent">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/cursos" className="hover:text-primary transition-colors">Cursos</a></li>
              <li><a href="/servicios" className="hover:text-primary transition-colors">Servicios</a></li>
              <li><a href="/en-vivo" className="hover:text-primary transition-colors">Transmisiones en Vivo</a></li>
            </ul>
          </div>

          <div className="animate-fade-in">
            <h4 className="font-semibold mb-4 text-accent">Síguenos</h4>
            <div className="flex gap-4">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-primary rounded-full hover:scale-110 transition-transform glow-red"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-secondary rounded-full hover:scale-110 transition-transform glow-blue"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gradient-hero rounded-full hover:scale-110 transition-transform glow-gold"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-secondary rounded-full hover:scale-110 transition-transform glow-blue"
              >
                <Send className="h-5 w-5" />
              </a>
            </div>

            <a
              href="https://wa.me/51999999999?text=Hola%20%F0%9F%91%8B%2C%20quisiera%20información%20sobre%20la%20Academia%20Masterclass%20Chaval_10"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              Contáctanos por WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
          <p>&copy; 2025 Academia Masterclass Chaval_10. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
