import { CalendarDays, Clock3, MapPin, Ticket, Share2 } from "lucide-react";
import { siteConfig } from "../config/site.config";
import { ticketWhatsappUrl, shareWhatsappUrl } from "../utils/whatsapp";

export default function HeroSection() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-kicker"><span /> PRESENTA <span /></div>
          <p className="hero-institution">Escuela de Danza y Arte<br/><strong>Colores de Mi Tierra</strong></p>
          <h1>La <em>Salamanca</em></h1>
          <p className="hero-tagline">Donde las almas pactan con el diablo y la danza despierta lo prohibido.</p>
          <p className="hero-description">Una noche de danza y teatro inspirada en una leyenda argentina. Un viaje por sus regiones, sus tradiciones y el misterio de La Salamanca.</p>
          <div className="hero-details">
            <span><CalendarDays /> {siteConfig.dateLabel}</span>
            <span><Clock3 /> {siteConfig.time} h</span>
            <span><MapPin /> {siteConfig.venue}</span>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href={ticketWhatsappUrl()} target="_blank" rel="noreferrer"><Ticket size={18}/> Comprar entradas</a>
            <a className="button button-ghost" href={shareWhatsappUrl()} target="_blank" rel="noreferrer"><Share2 size={18}/> Compartir</a>
          </div>
          <p className="hero-ticket-note">{siteConfig.ticketPrice} · Venta en el Teatro Achá</p>
        </div>
        <div className="hero-poster-wrap">
          <div className="poster-frame">
            <img src={siteConfig.poster} alt="Afiche oficial del espectáculo La Salamanca" fetchPriority="high" />
          </div>
          <span className="poster-caption">Una leyenda. Un viaje. Un pacto.</span>
        </div>
      </div>
      <a className="scroll-cue" href="#evento"><span /> Descubre el espectáculo</a>
    </section>
  );
}
