import { CalendarDays, MapPin, MessageCircle } from "lucide-react";
import { whatsappUrl } from "../utils/whatsapp";

export default function WorkshopCard({ workshop }) {
  const message = `Hola, quisiera información sobre el taller de ${workshop.title}. ¿Podrían avisarme cuando estén confirmadas la fecha y el lugar?`;
  return (
    <article className="workshop-card">
      <div className="workshop-image">
        <img src={workshop.image} alt={workshop.imageAlt} loading="lazy" />
        <span>{workshop.status}</span>
      </div>
      <div className="workshop-body">
        <h3>{workshop.title}</h3>
        <p>{workshop.description}</p>
        <div className="workshop-meta"><span><CalendarDays size={15}/> Fecha por confirmar</span><span><MapPin size={15}/> Lugar por confirmar</span></div>
        <a className="text-link" href={whatsappUrl(message)} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Consultar por WhatsApp</a>
      </div>
    </article>
  );
}
