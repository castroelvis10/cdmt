import SectionHeading from "../components/SectionHeading";

import ParticipantCard from "../components/ParticipantCard";

import { participants } from "../data/participants.data";

export default function ParticipantsSection() {

  return (

    <section
      className="section participants-section"
      id="invitados"
    >

      <SectionHeading

        eyebrow="En escena y en nuestros talleres"

        title="Artistas y maestros invitados"

        text="Conoce a los artistas que nos acompañan y a los maestros que compartirán su experiencia en el Tango."

        align="center"

      />


      <div className="participants-grid">

        {participants.map((participant) => (

          <ParticipantCard
            key={participant.name}
            participant={participant}
          />

        ))}

      </div>

    </section>

  );

}