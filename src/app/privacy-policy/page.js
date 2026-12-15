import dynamic from "next/dynamic";

const PrivacyPolicy = dynamic(() => import("@/components/terms/PrivacyPolicy"));

export const metadata = {
  title: "Privacy Policy | Jobzenter",
  description:
    "Read Jobzenter's privacy policy to understand how we collect, use, and protect your personal information.",
  alternates: { canonical: "/privacy-policy" },
  robots: "index, follow",
};

export default function PrivacyPage() {
  return <PrivacyPolicy />;
}
