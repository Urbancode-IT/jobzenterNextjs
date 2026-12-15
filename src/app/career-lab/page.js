import Link from "next/link";
import GoogleRating from "@/components/seo/GoogleRating";
import JsonLd from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  webPageSchema,
} from "@/lib/seo/structuredData";

export const metadata = {
  title: "Career Lab | Interview, Resume & Placement Prep | Jobzenter",
  description:
    "Jobzenter Career Lab in Pallikaranai, Chennai — interview preparation, resume building, mock interviews and placement preparation. Assistance is not a job guarantee.",
  alternates: { canonical: "/career-lab" },
  openGraph: {
    title: "Career Lab | Jobzenter Pallikaranai",
    description:
      "Prepare for IT hiring with Career Lab — resume, interview, mock interviews and placement preparation.",
    url: "https://jobzenter.in/career-lab",
    siteName: "Jobzenter",
    type: "website",
    images: [{ url: "https://jobzenter.in/logo.webp", alt: "Jobzenter Career Lab" }],
  },
};

const labLinks = [
  {
    href: "/career-lab/interview-preparation",
    title: "Interview Preparation",
    text: "HR, technical and coding interview patterns with structured guidance.",
  },
  {
    href: "/career-lab/resume-building",
    title: "Resume Building",
    text: "Build and refine a clearer IT resume with Career Lab tools and guidance.",
  },
  {
    href: "/career-lab/mock-interviews",
    title: "Mock Interviews",
    text: "Practise realistic interview rounds and improve how you communicate answers.",
  },
  {
    href: "/career-lab/placement-preparation",
    title: "Placement Preparation",
    text: "Readiness checklist and next steps before you register for placement assistance.",
  },
  {
    href: "/placement",
    title: "Placement Assistance",
    text: "Register for resume guidance, interview support and referrals when openings are available.",
  },
];

export default function CareerLabHubPage() {
  return (
    <>
      <JsonLd
        id="career-lab-hub"
        data={[
          webPageSchema({
            title: "Career Lab | Jobzenter",
            description: metadata.description,
            path: "/career-lab",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Career Lab", path: "/career-lab" },
          ]),
        ]}
      />

      <div className="container pt-3 pb-5" style={{ maxWidth: 920 }}>
        <p className="mb-3">
          <GoogleRating showLink />
        </p>

        <h1 className="mb-3">Career Lab at Jobzenter</h1>
        <p>
          Career Lab helps learners prepare for IT hiring processes alongside
          training. Use the guides below for interview practice, resume work and
          placement readiness. Jobzenter provides placement assistance — not a
          guaranteed job, company or salary.
        </p>

        <ul className="list-unstyled mt-4">
          {labLinks.map((item) => (
            <li key={item.href} className="mb-3">
              <h2 className="h5 mb-1">
                <Link href={item.href}>{item.title}</Link>
              </h2>
              <p className="mb-0">{item.text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-4">
          <Link href="/courses">Browse IT courses</Link>
          {" · "}
          <Link href="/reach-us">Contact Pallikaranai campus</Link>
        </p>
      </div>
    </>
  );
}
