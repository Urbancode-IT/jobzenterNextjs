export const metadata = {
  title: "Our Students | Jobzenter Success Stories",
  description:
    "See Jobzenter student success stories — placements, career transitions, and outcomes from our IT training programs.",
  alternates: { canonical: "/our-students" },
  openGraph: {
    title: "Our Students | Jobzenter",
    description:
      "See Jobzenter student success stories — placements, career transitions, and outcomes from our IT training programs.",
    url: "https://jobzenter.in/our-students",
    siteName: "Jobzenter",
    type: "website",
    images: [{ url: "https://jobzenter.in/logo.webp", alt: "Jobzenter" }],
  },
};

export default function OurStudentsLayout({ children }) {
  return children;
}
