import { UserRound } from "lucide-react";

export default function ParticipantCard({ participant }) {
  return (
    <article className="participant-card">
      <div className="participant-monogram" aria-hidden="true">
        <span>{participant.initials || <UserRound />}</span>
      </div>
      <div className="participant-copy">
        <span className="participant-role">{participant.role}</span>
        <h3>{participant.name}</h3>
        {participant.description && <p>{participant.description}</p>}
      </div>
    </article>
  );
}
