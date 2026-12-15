export const metadata = {
  title: "Placement Assistance & Job Support | Jobzenter",
  description:
    "Jobzenter placement support includes resume guidance, interview preparation, job referrals, and career assistance for trained candidates and freshers.",
  alternates: { canonical: "/placement" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Placement Assistance | Jobzenter",
    description:
      "Resume support, interview preparation, and job referrals to help Jobzenter learners move into IT roles.",
    url: "https://jobzenter.in/placement",
    siteName: "Jobzenter",
    type: "website",
    images: [{ url: "https://jobzenter.in/logo.webp", alt: "Jobzenter" }],
  },
};

export default function PlacementLayout({ children }) {
  return children;
}
