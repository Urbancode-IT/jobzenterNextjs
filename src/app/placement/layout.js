import JsonLd from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  webPageSchema,
} from "@/lib/seo/structuredData";

export const metadata = {
  title: "Placement Assistance in Chennai | Jobzenter",
  description:
    "Placement assistance in Pallikaranai, Chennai — resume guidance, interview preparation and job referrals for Jobzenter learners. Not a job guarantee. Enquire to start.",
  alternates: { canonical: "/placement" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Placement Assistance in Chennai | Jobzenter",
    description:
      "Resume support, interview preparation and referrals for Jobzenter learners in Pallikaranai. Assistance is not a job guarantee.",
    url: "https://jobzenter.in/placement",
    siteName: "Jobzenter",
    type: "website",
    images: [{ url: "https://jobzenter.in/logo.webp", alt: "Jobzenter" }],
  },
};

export default function PlacementLayout({ children }) {
  return (
    <>
      <JsonLd
        id="placement-page-schema"
        data={[
          webPageSchema({
            title: "Placement Assistance & Job Support | Jobzenter",
            description:
              "Jobzenter placement support includes resume guidance, interview preparation, job referrals, and career assistance for trained candidates and freshers.",
            path: "/placement",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Placement Assistance", path: "/placement" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
