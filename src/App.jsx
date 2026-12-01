import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./sections/HeroSection";
import EventSection from "./sections/EventSection";
import StorySection from "./sections/StorySection";
import ProgramSection from "./sections/ProgramSection";
import ParticipantsSection from "./sections/ParticipantsSection";
import AcademySection from "./sections/AcademySection";
import VideosSection from "./sections/VideosSection";
import WorkshopsSection from "./sections/WorkshopsSection";
import GallerySection from "./sections/GallerySection";
import ContactSection from "./sections/ContactSection";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <EventSection />
        <StorySection />
        <ProgramSection />
        <ParticipantsSection />
        <AcademySection />
        <VideosSection />
        <WorkshopsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
