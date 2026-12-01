import { Instagram, Facebook, Youtube, MessageCircle, ArrowUp } from "lucide-react";
import { siteConfig } from "../config/site.config";
import { whatsappUrl } from "../utils/whatsapp";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <img src={siteConfig.logo} alt="Colores de Mi Tierra" />
          <div><strong>COLORES DE MI TIERRA</strong><span>Escuela de Danza y Arte</span></div>
        </div>
        <p>La cultura se vive, se comparte y se baila.</p>
        <a className="footer-contact" href={whatsappUrl("Hola, quisiera comunicarme con Colores de Mi Tierra.")} target="_blank" rel="noreferrer">
          <MessageCircle size={17} /> WhatsApp {siteConfig.whatsappDisplay}
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Escuela de Danza y Arte Colores de Mi Tierra.</span>
        <a href="#inicio">Volver arriba <ArrowUp size={14} /></a>
      </div>
    </footer>
  );
}
