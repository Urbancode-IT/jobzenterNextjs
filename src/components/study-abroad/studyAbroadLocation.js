import { normalizeLocation } from "@/lib/seo/locationPaths";

/**
 * Location-specific copy for the Study Abroad landing page.
 * Jobzenter has one campus (Pallikaranai, Chennai); copy avoids any
 * claims about offices, outcomes or numbers that are not already on the site.
 */
const COPY = {
  chennai: {
    placeLabel: "Chennai",
    heroSubtext:
      "Unlock a world of opportunities. Jobzenter's Study Abroad counselling in Chennai helps students plan admissions to top universities in the USA, UK, Canada and beyond, with scholarship guidance at every step.",
    destinationsSubtitle:
      "Explore top-ranked universities in the world's most popular study destinations, with counselling for students in Chennai.",
    servicesSubtitle:
      "End-to-end Study Abroad support for students in Chennai, from shortlisting universities and applications to visa preparation and settling in abroad.",
    consultationDesc:
      "Fill the form and our Study Abroad team in Chennai will contact you within 24 hours to discuss your profile and options.",
  },
  pallikaranai: {
    placeLabel: "Pallikaranai, Chennai",
    heroSubtext:
      "Unlock a world of opportunities. Jobzenter's Study Abroad counselling in Pallikaranai, Chennai helps students plan admissions to top universities in the USA, UK, Canada and beyond, with scholarship guidance at every step.",
    destinationsSubtitle:
      "Explore top-ranked universities in the world's most popular study destinations, with counselling for students in Pallikaranai and across Chennai.",
    servicesSubtitle:
      "End-to-end Study Abroad support for students in Pallikaranai, Chennai, from shortlisting universities and applications to visa preparation and settling in abroad.",
    consultationDesc:
      "Fill the form and our Study Abroad team in Pallikaranai, Chennai will contact you within 24 hours to discuss your profile and options.",
  },
};

export function studyAbroadCopy(location) {
  return COPY[normalizeLocation(location)] || COPY.chennai;
}
