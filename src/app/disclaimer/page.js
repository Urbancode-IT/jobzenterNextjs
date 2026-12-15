import dynamic from "next/dynamic";

const Disclaimer = dynamic(() => import("@/components/terms/Disclaimer"));

export const metadata = {
  title: "Disclaimer | Jobzenter",
  description:
    "Read Jobzenter's disclaimer regarding website content, training information, and career outcomes.",
  alternates: { canonical: "/disclaimer" },
  robots: "index, follow",
};

export default function DisclaimerPage() {
  return <Disclaimer />;
}
