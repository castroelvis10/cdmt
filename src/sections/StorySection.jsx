import SectionHeading from "../components/SectionHeading";

export default function StorySection() {
  return (
    <section className="section story-section" id="historia">
      <div className="story-art">
        <img src="/images/posters/teaser-la-salamanca.webp" alt="Imagen promocional de La Salamanca: una figura misteriosa en una cueva" loading="lazy"/>
        <div className="story-art-label">LA LEYENDA<br/><strong>ARGENTINA</strong></div>
      </div>
      <div className="story-copy">
        <SectionHeading eyebrow="El relato" title="El camino hacia lo prohibido" />
        <p>Mateo, un joven bailarín de Santiago del Estero, emprende un viaje por distintas regiones de Argentina para conocer sus danzas, descubrir sus secretos y perfeccionar su arte.</p>
        <p>En el camino, una presencia enigmática parece guiar sus pasos. Lo que comienza como una búsqueda de conocimiento y superación se transforma, poco a poco, en un recorrido hacia un lugar donde los deseos tienen un precio.</p>
        <p className="story-highlight">La Salamanca: una leyenda de misterio, música y un pacto que puede cambiarlo todo.</p>
        <div className="story-tags"><span>Danza folklórica</span><span>Teatro</span><span>Tradición argentina</span></div>
      </div>
    </section>
  );
}
