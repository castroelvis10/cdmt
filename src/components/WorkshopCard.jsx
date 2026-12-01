import {
  CalendarDays,
  Clock3,
  MapPin,
  MessageCircle,
  Timer,
  Users,
  Banknote,
  GraduationCap,
  ChevronDown
} from "lucide-react";

import { whatsappUrl } from "../utils/whatsapp";

export default function WorkshopCard({ workshop }) {
  const detailItems = [
    {
      label: "Fecha",
      value: workshop.date,
      Icon: CalendarDays
    },
    {
      label: "Horario",
      value: workshop.time,
      Icon: Clock3
    },
    {
      label: "Duración",
      value: workshop.duration,
      Icon: Timer
    },
    {
      label: "Lugar",
      value: workshop.venue,
      Icon: MapPin
    },
    {
      label: "Público",
      value: workshop.audience,
      Icon: Users
    }
  ].filter((item) => item.value);

  const message =
    workshop.whatsappMessage ||
    `Hola, quisiera información sobre ${workshop.title}.`;

  return (
    <article className="cdmt-workshop-card">

      {/* IMAGEN */}

      <div className="cdmt-workshop-media">

        <img
          src={workshop.image}
          alt={workshop.imageAlt || workshop.title}
          loading="lazy"
        />

        <span
          className={`cdmt-workshop-status cdmt-status--${workshop.statusType}`}
        >
          {workshop.status}
        </span>

      </div>


      {/* INFORMACIÓN PRINCIPAL */}

      <div className="cdmt-workshop-content">

        <span className="cdmt-workshop-category">
          {workshop.category}
        </span>

        <h3>{workshop.title}</h3>

        <p className="cdmt-workshop-description">
          {workshop.description}
        </p>

        <div className="cdmt-workshop-quickinfo">
          <span>
            {workshop.quickInfo}
          </span>
        </div>


        {/* INFORMACIÓN DESPLEGABLE */}

        <details className="cdmt-accordion">

          <summary>
            <span>Ver detalles del taller</span>
            <ChevronDown className="cdmt-chevron" size={18} />
          </summary>

          <div className="cdmt-accordion-content">

            {workshop.detailsIntro && (
              <p className="cdmt-detail-intro">
                {workshop.detailsIntro}
              </p>
            )}

            {detailItems.length > 0 && (
              <div className="cdmt-detail-list">

                {detailItems.map(({ label, value, Icon }) => (

                  <div className="cdmt-detail-item" key={label}>

                    <Icon size={17} />

                    <div>
                      <small>{label}</small>
                      <span>{value}</span>
                    </div>

                  </div>

                ))}

              </div>
            )}


            {workshop.instructors && (
              <div className="cdmt-workshop-instructor">

                <GraduationCap size={19} />

                <div>
                  <small>Maestros invitados</small>
                  <strong>{workshop.instructors}</strong>

                  <a href="#invitados">
                    Conocer su trayectoria
                  </a>
                </div>

              </div>
            )}


            {workshop.prices?.length > 0 && (
              <div className="cdmt-price-section">

                <span className="cdmt-detail-label">
                  <Banknote size={16} />
                  Inversión
                </span>

                <div className="cdmt-price-grid">

                  {workshop.prices.map((price) => (

                    <div
                      className="cdmt-price-item"
                      key={price.label}
                    >

                      <small>{price.label}</small>
                      <strong>{price.amount}</strong>

                    </div>

                  ))}

                </div>

              </div>
            )}


            {workshop.detailsMessage && (
              <p className="cdmt-detail-pending">
                {workshop.detailsMessage}
              </p>
            )}

          </div>

        </details>


        {/* BOTÓN */}

        <a
          className="cdmt-workshop-button"
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={17} />
          {workshop.ctaLabel || "Consultar por WhatsApp"}
        </a>

      </div>

    </article>
  );
}