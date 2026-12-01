import { CalendarDays, Clock3, MapPin, Ticket, MessageCircle, ExternalLink } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { siteConfig } from "../config/site.config";
import { ticketWhatsappUrl, whatsappUrl } from "../utils/whatsapp";

export default function EventSection() {
  return (
    <section className="section event-section" id="evento">
      <div className="event-poster-small"><img src={siteConfig.poster} alt="Afiche oficial de La Salamanca" loading="lazy"/></div>
      <div className="event-info">
        <SectionHeading eyebrow="La cita" title="Una noche para vivir la leyenda" text="La Escuela de Danza y Arte Colores de Mi Tierra presenta una experiencia escénica que une danza folklórica, teatro y tradición argentina."/>
        <div className="event-facts">
          <div><CalendarDays/><span><small>Fecha</small><strong>{siteConfig.dateLabel}</strong></span></div>
          <div><Clock3/><span><small>Inicio</small><strong>{siteConfig.time} horas</strong></span></div>
          <div><MapPin/><span><small>Lugar</small><strong>{siteConfig.venue}</strong><small>{siteConfig.address}</small></span></div>
          <div><Ticket/><span><small>Entradas</small><strong>{siteConfig.ticketPrice}</strong><small>{siteConfig.ticketNote}</small></span></div>
        </div>
        <div className="event-actions">
          <a className="button button-primary" href={ticketWhatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Comprar / consultar por WhatsApp</a>
          <a className="text-link" href={siteConfig.mapUrl} target="_blank" rel="noreferrer">Ver ubicación <ExternalLink size={15}/></a>
        </div>
      </div>
    </section>
  );
}
