import CallToAction from "../components/CallToAction";
import EventsCalendar from "../components/EventsCalendar";
import Hero from "../components/Hero";
import PhotoGallery from "../components/PhotoGallery";
import ProgramGrid from "../components/ProgramGrid";
import SectionHeader from "../components/SectionHeader";

// Matches "Village Up San Diego -- What We Do" in Figma.
export default function WhatWeDoPage() {
  return (
    <>
      <Hero
        eyebrow="What does VillageUp do?"
        title="What We Do"
        blurb="*some blurb*"
        photoLabel="[Community photo]"
      />

      <section className="section section--white">
        <div className="container">
          <SectionHeader
            eyebrow="Our programs"
            title="Existing Programs"
            link={{ to: "/what-we-do#real-talk", label: "All programs" }}
          />
          <ProgramGrid columns={2} />
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <EventsCalendar />
        </div>
      </section>

      <PhotoGallery />
      <CallToAction layout="split" cards={["circle", "donate"]} />
    </>
  );
}
