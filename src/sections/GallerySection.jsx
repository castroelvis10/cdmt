import SectionHeading from "../components/SectionHeading";

export default function GallerySection() {
  return (
    <section className="section gallery-section" id="galeria">
      <div className="gallery-copy">
        <SectionHeading eyebrow="Después de la función" title="La galería de La Salamanca" text="Después de la presentación publicaremos aquí fotografías y momentos del espectáculo para que puedas revivir esta noche."/>
        <span className="coming-pill">Galería fotográfica · Próxima publicación</span>
      </div>
      <div className="gallery-teaser">
        <img src="/images/posters/teaser-academia.webp" alt="Imagen promocional de la academia para La Salamanca" loading="lazy"/>
        <div><strong>La Salamanca</strong><span>1 de diciembre de 2026 · Teatro Achá</span></div>
      </div>
    </section>
  );
}
