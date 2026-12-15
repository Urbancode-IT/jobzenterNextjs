import dynamic from "next/dynamic";
import { preload } from "react-dom";
import HeroSection from "@/components/HeroSection";
import BelowFold from "@/components/BelowFold";
import JsonLd from "@/components/seo/JsonLd";
import {
  HomeInterviewPrep,
  HomeIntro,
} from "@/components/HomeLocationSections";
import courseCategories from "@/components/courses/courseCategories";
import {
  breadcrumbSchema,
  campusSchema,
  faqPageSchema,
  itemListSchema,
  webPageSchema,
} from "@/lib/seo/structuredData";
import { categorySeoPath } from "@/lib/seo/chennaiUrls";
import {
  getHomeLocationConfig,
  locationLabelFull,
} from "@/lib/seo/homeLocations";

const AboutSection = dynamic(() => import("@/components/AboutSection"));
const TopRatedCourses = dynamic(() => import("@/components/TopRatedCourse"));
const WhyChooseUs = dynamic(() => import("@/components/aboutus/WhyChooseUs"));
const SuccessSection = dynamic(() => import("@/components/SuccessSection"));
const StudentReviews = dynamic(() => import("@/components/StudentReviews"));
const InDemandTools = dynamic(() => import("@/components/InDemandTools"));
const FaqSection = dynamic(() => import("@/components/FaqSection"));

export default function HomePageContent({ location = "chennai" }) {
  const cfg = getHomeLocationConfig(location);
  const place = locationLabelFull(cfg.key);

  preload("/hero-banners/mern.jpg", {
    as: "image",
    fetchPriority: "high",
  });

  return (
    <>
      <JsonLd
        id={`home-webpage-${cfg.key}`}
        data={[
          webPageSchema({
            title: cfg.webPageTitle,
            description: cfg.metaDescription,
            path: cfg.path,
          }),
          breadcrumbSchema(cfg.breadcrumbItems),
          campusSchema(cfg.key),
          itemListSchema({
            name: `Jobzenter IT course categories in ${place}`,
            description: `Course categories offered by Jobzenter for learners in ${place}.`,
            items: courseCategories.map((category) => ({
              name: `${category.title} Courses in ${place}`,
              path: categorySeoPath(category, cfg.key),
            })),
          }),
          faqPageSchema(cfg.faqs),
        ]}
      />
      <HeroSection
        titlePrefix={cfg.heroTitlePrefix}
        titleAccent={cfg.heroTitleAccent}
        subtitle={cfg.heroSubtitle}
        location={cfg.key}
      />
      <BelowFold>
        <HomeIntro location={cfg.key} />
        <AboutSection subtitle={cfg.demandingSubtitle} location={cfg.key} />
        <TopRatedCourses subtitle={cfg.trendingSubtitle} location={cfg.key} />
        <WhyChooseUs showProvide={false} variant="home" homeLead={cfg.whyLead} />
        <HomeInterviewPrep location={cfg.key} />
        <SuccessSection />
        <StudentReviews />
        <InDemandTools />
        <FaqSection items={cfg.faqs} lead={cfg.faqLead} />
      </BelowFold>
    </>
  );
}
