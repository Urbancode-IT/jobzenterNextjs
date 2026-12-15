import dynamic from "next/dynamic";
import Script from "next/script";

const Resume = dynamic(() => import("@/components/resumeBuild/Resume"));

export const metadata = {
  title: "Resume Builder & Guidance | Jobzenter Career Lab",
  description:
    "Build a clearer IT resume with Jobzenter’s resume tools and guidance in Chennai. Use it with interview prep and placement assistance.",
  keywords: [
    "resume builder",
    "IT resume building Chennai",
    "resume templates",
    "create resume online",
    "jobzenter resume",
    "download resume pdf",
  ],
  openGraph: {
    title: "Resume Builder & Guidance | Jobzenter Career Lab",
    description:
      "Create and refine a professional resume with Jobzenter Career Lab support in Pallikaranai, Chennai.",
    url: "https://jobzenter.in/career-lab/resume-building",
    siteName: "Jobzenter",
    type: "website",
    images: [
      {
        url: "https://jobzenter.in/logo.webp",
        alt: "Jobzenter Resume Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume Builder & Guidance | Jobzenter",
    description: "IT resume tools and guidance from Jobzenter Career Lab.",
    images: ["https://jobzenter.in/logo.webp"],
  },
  alternates: { canonical: "/career-lab/resume-building" },
};

export default function InterviewStudy() {
  return (
    <>
      <Script
        id="resume-schema"
        type="application/ld+json"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Jobzenter Resume Builder",
            url: "https://jobzenter.in/career-lab/resume-building",
            applicationCategory: "Resume Builder Tool",
            operatingSystem: "All",
            offers: {
              "@type": "Offer",
              price: "0.00",
              priceCurrency: "INR",
            },
            description:
              "A free online resume builder to create modern, professional resumes with downloadable templates.",
            provider: {
              "@type": "Organization",
              name: "Jobzenter",
              url: "https://jobzenter.in",
              logo: "https://jobzenter.in/logo.webp",
            },
          }),
        }}
      />

      <Resume />
    </>
  );
}
