import dynamic from "next/dynamic";
import Script from "next/script";

const InterviewPage = dynamic(() => import("@/components/interview/Interview"));

export const metadata = {
  title: "Interview Preparation in Chennai | Jobzenter Career Lab",
  description:
    "Interview preparation in Pallikaranai, Chennai — HR, technical and coding round practice with Career Lab support. Enquire to join.",
  keywords: [
    "interview preparation",
    "technical interview questions",
    "hr interview questions",
    "coding interview preparation",
    "job interview tips",
    "IT interview preparation",
    "jobzenter interview prep",
  ],
  openGraph: {
    title: "Interview Preparation Guide – HR + Technical + Coding | Jobzenter",
    description:
      "Prepare for job interviews with curated HR questions, coding exercises, technical round strategies, and real interview advice.",
    url: "https://jobzenter.in/career-lab/interview-preparation",
    siteName: "Jobzenter",
    type: "website",
    images: [
      {
        url: "https://jobzenter.in/logo.webp",
        alt: "Job Interview Preparation – Jobzenter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Job Interview Preparation – Jobzenter",
    description: "HR + Technical + Coding interview preparation guide.",
    images: ["https://jobzenter.in/logo.webp"],
  },
  alternates: { canonical: "/career-lab/interview-preparation" },
};

export default function InterviewStudy() {
  return (
    <>
      <Script
        id="interview-prep-schema"
        type="application/ld+json"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Interview Preparation – Jobzenter",
            url: "https://jobzenter.in/career-lab/interview-preparation",
            description:
              "A complete guide for cracking job interviews including HR, technical, and coding rounds.",
            publisher: {
              "@type": "Organization",
              name: "Jobzenter",
              url: "https://jobzenter.in",
              logo: "https://jobzenter.in/logo.webp",
            },
          }),
        }}
      />

      <InterviewPage />
    </>
  );
}
