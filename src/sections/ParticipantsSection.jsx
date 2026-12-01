import SectionHeading from "../components/SectionHeading";
import ParticipantCard from "../components/ParticipantCard";
import { participants } from "../data/participants.data";

export default function ParticipantsSection() {
  return (
    <section className="section participants-section" id="invitados">
      <SectionHeading eyebrow="En escena con nosotros" title="Artistas invitados" text="Un encuentro de talentos y expresiones que acompañan esta noche de danza y teatro." align="center"/>
      <div className="participants-grid">
        {participants.map((participant) => <ParticipantCard key={participant.name} participant={participant}/>)}
      </div>
    </section>
  );
}
