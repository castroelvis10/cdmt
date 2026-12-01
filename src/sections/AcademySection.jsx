import SectionHeading from "../components/SectionHeading";
import { academyGallery } from "../data/gallery.data";

export default function AcademySection() {
  return (
    <section className="section academy-section" id="academia">
      <SectionHeading eyebrow="Nuestra casa artística" title="Escuela de Danza y Arte Colores de Mi Tierra" text="Un espacio donde la danza, la expresión y las tradiciones se convierten en experiencias compartidas."/>
      <div className="academy-gallery">
        {academyGallery.map((photo, i) => (
          <figure className={`academy-photo academy-photo-${i + 1}`} key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy"/>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
