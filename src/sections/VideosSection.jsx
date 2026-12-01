import SectionHeading from "../components/SectionHeading";
import { invitationVideos } from "../data/videos.data";

export default function VideosSection() {
  return (
    <section className="section videos-section" id="videos">
      <SectionHeading eyebrow="La invitación" title="Siente la energía de La Salamanca" text="Videos breves de invitación y preparación de nuestra academia." align="center"/>
      <div className="videos-grid">
        {invitationVideos.map((video) => (
          <article className="video-card" key={video.src}>
            <video controls playsInline preload="metadata" poster={video.poster}>
              <source src={video.src} type="video/mp4"/>
              Tu navegador no puede reproducir este video.
            </video>
            <div className="video-caption"><h3>{video.title}</h3><p>{video.description}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
