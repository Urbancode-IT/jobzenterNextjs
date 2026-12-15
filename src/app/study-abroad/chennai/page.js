import StudyAbroadLanding from "@/components/study-abroad/StudyAbroadLanding";

export const metadata = {
  title: "Study Abroad Counselling in Chennai | Jobzenter",
  description:
    "Plan your overseas education with Jobzenter Study Abroad counselling in Chennai: university shortlisting, applications support, and English pathway guidance for USA, UK, Canada, Australia and more.",
  alternates: { canonical: "/study-abroad/chennai" },
  openGraph: {
    title: "Study Abroad Counselling in Chennai | Jobzenter",
    description:
      "Study Abroad guidance from Jobzenter in Chennai for major destinations, with transparent counselling and next-step support.",
    url: "https://jobzenter.in/study-abroad/chennai",
    siteName: "Jobzenter",
    type: "website",
  },
};

export default function StudyAbroadChennaiPage() {
  return <StudyAbroadLanding location="chennai" />;
}
