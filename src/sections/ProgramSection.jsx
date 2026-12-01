import { Music2 } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { program } from "../data/program.data";

export default function ProgramSection() {
  return (
    <section className="section program-section" id="programa">
      <SectionHeading eyebrow="El recorrido artístico" title="Ocho cuadros. Un solo destino." text="Un recorrido por distintas regiones de Argentina que culmina en el acto central: La Salamanca." align="center"/>
      <div className="program-grid">
        {program.map((item, index) => (
          <article className={`program-card ${index === 7 ? "program-card-final" : ""}`} key={item.number}>
            <div className="program-number">{item.number}</div>
            <div className="program-card-content">
              <span className="program-label">{index === 7 ? "ACTO CENTRAL" : "CUADRO"}</span>
              <h3>{item.title}</h3>
              <p className="program-dances"><Music2 size={15}/>{item.dances}</p>
              <p className="program-description">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
      
    </section>
  );
}
