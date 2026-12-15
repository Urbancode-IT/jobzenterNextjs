"use client";

import dynamic from "next/dynamic";

const HeroPlacement = dynamic(() => import("@/components/placement/HeroPlacement"));
const PlacementStudent = dynamic(() => import("@/components/placement/PlacementStudent"));
const InterviewOffers = dynamic(() => import("@/components/placement/InterviewOffers"));
const WhatWeOffer = dynamic(() => import("@/components/placement/WhatWe"));
const WhoIsThisFor = dynamic(() => import("@/components/placement/WhoIsThisFor"));
const Questions = dynamic(() => import("@/components/courses/Questions"));
const ResumeRegister = dynamic(
  () => import("@/components/resumeBuild/components/ResumeRegister")
);

const placementFaqData = [
  {
    question: "What is included in placement assistance?",
    answer:
      "Resume guidance, interview preparation support and access to relevant openings when available. Employers make final hiring decisions.",
  },
  {
    question: "Is a job guaranteed?",
    answer:
      "No. Assistance is not a guarantee of employment, company or salary. Results depend on skills, preparation and market openings.",
  },
  {
    question: "Who can register?",
    answer:
      "Learners and candidates who meet programme criteria — confirm eligibility when you register.",
  },
  {
    question: "How long does it take?",
    answer:
      "Timelines vary by skills, preparation and market openings. Support typically includes resume preparation, mock interviews and referrals after training.",
  },
  {
    question: "Where are you based?",
    answer:
      "Pallikaranai, Chennai — see Reach Us for address, map and contact options.",
  },
  {
    question: "How do I register for placement assistance?",
    answer:
      "Fill out the registration form on this page or contact our team. Once registered, a coordinator will explain next steps.",
  },
];

const placementRegisterSubtext =
  "Share your details. Our team will explain next steps for placement assistance — timelines vary by profile and openings.";

export default function PlacementPage() {
  return (
    <>
      <HeroPlacement />
      <PlacementStudent />
      <InterviewOffers />
      <WhatWeOffer />
      <WhoIsThisFor />
      <ResumeRegister
        sectionId="placement-register"
        emailVia="Placement services page Registration"
        title="Register Using The Form"
        subtext={placementRegisterSubtext}
      />
      <Questions data={placementFaqData} />
    </>
  );
}
