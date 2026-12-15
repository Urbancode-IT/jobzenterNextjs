import React from "react";
import StudyAbroadHero from "./StudyAbroadHero";
import DestinationsSection from "./DestinationsSection";
import MbbsAbroadSection from "./MbbsAbroadSection";
import MbbsDestinationsSection from "./MbbsDestinationsSection";
import ServicesSection from "./ServicesSection";
import ConsultationSection from "./ConsultationSection";
import TestimonialsSection from "./TestimonialsSection";

export default function StudyAbroadLanding({ location = "chennai" }) {
  return (
    <>
      <StudyAbroadHero location={location} />
      <DestinationsSection location={location} />
      <MbbsAbroadSection />
      <MbbsDestinationsSection />
      <ServicesSection location={location} />
      <ConsultationSection location={location} />
      <TestimonialsSection />
    </>
  );
}
