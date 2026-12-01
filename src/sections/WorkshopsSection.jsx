import SectionHeading from "../components/SectionHeading";
import WorkshopCard from "../components/WorkshopCard";
import { workshops } from "../data/workshops.data";

export default function WorkshopsSection() {
  return (
    <section className="section workshops-section" id="talleres">
      <SectionHeading eyebrow="Sigue aprendiendo" title="Próximos talleres y cursos" text="La experiencia continúa más allá del espectáculo. Consulta por los próximos talleres y cursos vacacionales." align="center"/>
      <div className="workshops-grid">
        {workshops.map((workshop) => <WorkshopCard key={workshop.title} workshop={workshop}/>)}
      </div>
      <p className="workshop-footnote">Las fechas, horarios y lugares de los talleres se anunciarán próximamente. Para consultas y avisos, escríbenos al WhatsApp institucional.</p>
    </section>
  );
}
