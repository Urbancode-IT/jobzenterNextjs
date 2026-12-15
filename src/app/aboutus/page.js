import dynamic from "next/dynamic";
import HeroSection from "@/components/aboutus/HeroAbout";
import JsonLd from "@/components/seo/JsonLd";
import GoogleRating from "@/components/seo/GoogleRating";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/structuredData";

const WhoWeAre = dynamic(() => import("@/components/aboutus/WhoWeAre"));
const MissionVision = dynamic(() => import("@/components/aboutus/MissionVision"));
const WhyChooseUs = dynamic(() => import("@/components/aboutus/WhyChooseUs"));
const FutureSection = dynamic(() => import("@/components/FutureSection"));
const Questions = dynamic(() => import("@/components/courses/Questions"));

export const metadata = {
  title: "About Jobzenter | IT Training Institute in Pallikaranai",
  description:
    "About Jobzenter — IT training and career development in Pallikaranai, Chennai with hands-on courses, Career Lab support and placement assistance.",
  alternates: { canonical: "/aboutus" },
  openGraph: {
    title: "About Jobzenter | IT Training Institute in Pallikaranai",
    description:
      "Learn about Jobzenter in Pallikaranai — practical IT courses, mentor support and placement assistance.",
    url: "https://jobzenter.in/aboutus",
    siteName: "Jobzenter",
    type: "website",
    images: [{ url: "https://jobzenter.in/logo.webp", alt: "Jobzenter Pallikaranai" }],
  },
};

const aboutFaqData = [
  {
    question: "What is Jobzenter?",
    answer:
      "Jobzenter is an IT training and career development institute in Pallikaranai, Chennai. We offer practical courses, mentor-led learning, interview preparation, resume support, and placement assistance to help learners build job-ready skills.",
  },
  {
    question: "What kind of IT courses does Jobzenter offer in Chennai?",
    answer:
      "Jobzenter offers classroom and flexible training options across Full Stack Development, Software Testing, Cloud & DevOps, Programming Languages, UI/UX, AI & Data Science, Databases, Cybersecurity & Networking, Digital Marketing, CRM, Automation, Languages, and Healthcare-related programs. Browse categories on the Courses page.",
  },
  {
    question: "Does Jobzenter provide placement assistance?",
    answer:
      "Yes. Jobzenter provides placement assistance that can include resume guidance, interview preparation, mock interviews, and job referrals. Support focuses on preparing learners for interviews and connecting them with opportunities — outcomes depend on skills, effort, and market demand.",
  },
  {
    question: "Where is Jobzenter located in Chennai?",
    answer:
      "Jobzenter is at 9/29, 5th St, Kamakoti Nagar, Pallikaranai, Chennai, Tamil Nadu 600100. See maps and enquiry options on our Reach Us page.",
  },
  {
    question: "How can I get career guidance or start a course?",
    answer:
      "Explore Chennai course pages from the Courses hub, use Career Lab for resume and interview preparation, or contact the team through Reach Us / enquiry forms for counselling and next steps.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <JsonLd
        id="about-webpage"
        data={[
          webPageSchema({
            title: "About Jobzenter | IT Training Institute in Chennai",
            description: metadata.description,
            path: "/aboutus",
            type: "AboutPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/aboutus" },
          ]),
        ]}
      />
      <div className="container pt-3">
        <p className="mb-3">
          <GoogleRating />
        </p>
      </div>
      <HeroSection />
      <WhoWeAre />
      <MissionVision />
      <WhyChooseUs showWhyChoose={false} />
      <FutureSection />
      <Questions data={aboutFaqData} />
    </>
  );
}
