import SectionHeading from "../components/SectionHeading";
import WorkshopCard from "../components/WorkshopCard";
import { workshops } from "../data/workshops.data";

export default function WorkshopsSection() {
  return (
    <section
      className="section cdmt-section cdmt-workshops-section"
      id="talleres"
    >

      <SectionHeading
        eyebrow="Sigue aprendiendo"
        title="Talleres y cursos"
        text="La experiencia continúa más allá del espectáculo. Descubre nuestros espacios de formación y encuentra tu próxima experiencia artística."
        align="center"
      />

      <div className="cdmt-workshops-grid">

        {workshops.map((workshop) => (
          <WorkshopCard
            key={workshop.id}
            workshop={workshop}
          />
        ))}

      </div>

      <p className="cdmt-section-note">
        Los próximos talleres y cursos se anunciarán a través de nuestros canales oficiales.
      </p>

    </section>
  );
}