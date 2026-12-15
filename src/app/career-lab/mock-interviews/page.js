import dynamic from "next/dynamic";
import Script from "next/script";

const Career = dynamic(() => import("@/components/career-labs/Mockinterviews/Career"));

export const metadata = {
  title: "Mock Interviews in Chennai | Jobzenter Career Lab",
  description:
    "Practise technical and HR interview rounds with Jobzenter mock interview sessions in Pallikaranai. Build confidence before real interviews.",
  keywords: [
    "mock interviews",
    "technical mock interview",
    "hr mock interview",
    "coding interview practice",
    "job interview preparation",
    "interview coaching",
    "jobzenter mock interview",
  ],
  openGraph: {
    title: "Mock Interviews in Chennai | Jobzenter Career Lab",
    description:
      "Structured mock HR and technical rounds with Jobzenter Career Lab in Pallikaranai, Chennai.",
    url: "https://jobzenter.in/career-lab/mock-interviews",
    siteName: "Jobzenter",
    type: "website",
    images: [
      {
        url: "https://jobzenter.in/logo.webp",
        alt: "Mock Interview Coaching - Jobzenter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mock Interviews in Chennai | Jobzenter",
    description: "Practise IT interview rounds with Jobzenter Career Lab.",
    images: ["https://jobzenter.in/logo.webp"],
  },
  alternates: { canonical: "/career-lab/mock-interviews" },
};

export default function Bootcamps() {
  return (
    <>
      <Script
        id="mock-interview-schema"
        type="application/ld+json"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: "Jobzenter Mock Interview Program",
            url: "https://jobzenter.in/career-lab/mock-interviews",
            description:
              "Mock Interview training including HR rounds, technical interviews, coding tests, and soft skill assessment.",
            provider: {
              "@type": "Organization",
              name: "Jobzenter",
              url: "https://jobzenter.in",
              logo: "https://jobzenter.in/logo.webp",
            },
            offers: {
              "@type": "Offer",
              price: "0.00",
              priceCurrency: "INR",
              description: "Free mock interview sessions for Jobzenter students",
            },
          }),
        }}
      />

      <Career />
    </>
  );
}
