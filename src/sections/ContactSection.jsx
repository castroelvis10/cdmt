import { MessageCircle, MapPin, CalendarDays, Clock3, Share2 } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { siteConfig } from "../config/site.config";
import { ticketWhatsappUrl, whatsappUrl, shareWhatsappUrl } from "../utils/whatsapp";

export default function ContactSection() {
  return (
    <section className="section contact-section" id="contacto">
      <div className="contact-panel">
        <div className="contact-copy">
          <SectionHeading eyebrow="Te esperamos" title="Sé parte de esta noche" text="Ven a vivir una historia donde la danza despierta lo prohibido."/>
          <div className="contact-details">
            <span><CalendarDays/> {siteConfig.dateLabel}</span>
            <span><Clock3/> {siteConfig.time} h</span>
            <span><MapPin/> {siteConfig.venue} · {siteConfig.address}</span>
          </div>
        </div>
        <div className="contact-actions">
          <div className="contact-price"><small>Entrada</small><strong>{siteConfig.ticketPrice}</strong><span>Venta en el teatro</span></div>
          <a className="button button-primary button-wide" href={ticketWhatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle/> Comprar entradas</a>
          <a className="button button-outline button-wide" href={shareWhatsappUrl()} target="_blank" rel="noreferrer"><Share2/> Compartir por WhatsApp</a>
          <a className="contact-number" href={whatsappUrl()} target="_blank" rel="noreferrer">Consultas: {siteConfig.whatsappDisplay}</a>
        </div>
      </div>
    </section>
  );
}
