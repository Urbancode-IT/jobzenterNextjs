"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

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
    question: "How is placement preparation different from placement assistance?",
    answer:
      "This Career Lab page focuses on readiness — what to practise before interviews. For registration into Jobzenter placement assistance, use the Placement Assistance page.",
  },
  {
    question: "What should I prepare before placements?",
    answer:
      "A clear resume, role-relevant projects, and practise for HR, technical and coding rounds. Career Lab also offers interview preparation, resume building and mock interviews.",
  },
  {
    question: "Is a job guaranteed after preparation?",
    answer:
      "No. Preparation improves readiness. Jobzenter provides placement assistance, not a guarantee of employment, company or salary.",
  },
  {
    question: "Who is this for?",
    answer:
      "Freshers and job seekers preparing for IT hiring processes. Confirm eligibility when you enquire or register.",
  },
  {
    question: "Where can I register for placement assistance?",
    answer:
      "Visit the Placement Assistance page or Reach Us. Our team will explain next steps based on your profile.",
  },
  {
    question: "Where is Jobzenter based?",
    answer:
      "Pallikaranai, Chennai. See Reach Us for address, phone and map.",
  },
];

const placementRegisterSubtext =
  "Register for placement preparation guidance — our team will share next steps. For full placement assistance registration, also see the Placement Assistance page.";

export default function PlacementPreparationPage() {
  return (
    <>
      <HeroPlacement
        title="Placement Preparation"
        description="Use this Career Lab guide to get placement-ready — resume focus, interview practice areas and next steps. For placement assistance registration, visit our Placement Assistance page. Jobzenter does not guarantee a job or salary."
      />
      <p className="container text-center mb-4" style={{ maxWidth: 720 }}>
        Looking to register for placement assistance?{" "}
        <Link href="/placement">Go to Placement Assistance</Link>
        {" · "}
        <Link href="/career-lab/interview-preparation">Interview Preparation</Link>
        {" · "}
        <Link href="/career-lab/resume-building">Resume Building</Link>
      </p>
      <PlacementStudent />
      <InterviewOffers />
      <WhatWeOffer />
      <WhoIsThisFor />
      <ResumeRegister
        sectionId="placement-register"
        emailVia="Placement preparation page Registration"
        title="Register Using The Form"
        subtext={placementRegisterSubtext}
      />
      <Questions data={placementFaqData} />
    </>
  );
}
