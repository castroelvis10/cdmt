import { ChevronDown, ExternalLink, Phone } from "lucide-react";

export default function ParticipantCard({ participant }) {
  const hasDetails =
    participant.highlights?.length > 0 ||
    participant.detailsMessage ||
    participant.contacts?.length > 0 ||
    participant.socialLinks?.length > 0;

  return (
    <article className="cdmt-person-card">
      <div className="cdmt-person-media">
        {participant.image ? (
          <img
            className="cdmt-person-photo"
            src={participant.image}
            alt={participant.imageAlt || participant.name}
            loading="lazy"
          />
        ) : (
          <div className="cdmt-person-placeholder">
            <span>{participant.initials}</span>
            <small>{participant.role}</small>
          </div>
        )}
      </div>

      <div className="cdmt-person-content">
        <span className="cdmt-person-role">{participant.role}</span>
        <h3>{participant.name}</h3>
        {participant.summary && (
          <p className="cdmt-person-summary">{participant.summary}</p>
        )}

        {hasDetails && (
          <details className="cdmt-accordion cdmt-person-accordion">
            <summary>
              <span>Conocer más</span>
              <ChevronDown className="cdmt-chevron" size={18} />
            </summary>

            <div className="cdmt-accordion-content">
              {participant.highlights?.length > 0 && (
                <div className="cdmt-person-highlights">
                  <ul>
                    {participant.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              )}

              {participant.detailsMessage && (
                <p className="cdmt-detail-pending">
                  {participant.detailsMessage}
                </p>
              )}

              {(participant.contacts?.length > 0 ||
                participant.socialLinks?.length > 0) && (
                <div className="cdmt-person-links">
                  {participant.contacts?.length > 0 && (
                    <>
                      <span className="cdmt-detail-label">
                        <Phone size={16} />
                        Contacto
                      </span>
                      {participant.contacts.map((contact) => (
                        <a
                          className="cdmt-person-link"
                          href={contact.href}
                          key={contact.href}
                        >
                          <Phone size={15} />
                          {contact.label}
                        </a>
                      ))}
                    </>
                  )}

                  {participant.socialLinks?.length > 0 && (
                    <>
                      <span className="cdmt-detail-label">
                        <ExternalLink size={16} />
                        Redes sociales
                      </span>
                      {participant.socialLinks.map((link) => (
                        <a
                          className="cdmt-person-link"
                          href={link.url}
                          key={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={15} />
                          {link.label}
                        </a>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
          </details>
        )}
      </div>
    </article>
  );
}
