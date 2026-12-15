import dynamic from "next/dynamic";

const TermsAndConditions = dynamic(() => import("@/components/terms/TermsAndConditions"));

export const metadata = {
  title: "Terms and Conditions | Jobzenter",
  description:
    "Review Jobzenter's terms and conditions for using our website, training programs, and related services.",
  alternates: { canonical: "/terms-conditions" },
  robots: "index, follow",
};

export default function TermsPage() {
  return <TermsAndConditions />;
}
