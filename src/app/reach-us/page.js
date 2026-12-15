import dynamic from "next/dynamic";
import Script from "next/script";
import GoogleRating from "@/components/seo/GoogleRating";

const ReachUs = dynamic(() => import("@/components/reach-us/ReachUs"));

export const metadata = {
  title: "Contact Jobzenter | Pallikaranai, Chennai",
  description:
    "Visit or message Jobzenter at Kamakoti Nagar, Pallikaranai, Chennai 600100. Call +91 90577 70577 for IT courses, Career Lab and placement assistance.",
  openGraph: {
    title: "Contact Jobzenter | Pallikaranai, Chennai",
    description:
      "Reach Jobzenter in Pallikaranai for courses, counselling and placement assistance.",
    url: "https://jobzenter.in/reach-us",
    siteName: "Jobzenter",
    type: "website",
    images: [
      {
        url: "https://jobzenter.in/logo.webp",
        alt: "Contact Jobzenter Pallikaranai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Jobzenter | Pallikaranai, Chennai",
    description:
      "Call +91 90577 70577 or enquire online for Jobzenter Pallikaranai.",
    images: ["https://jobzenter.in/logo.webp"],
  },
  alternates: { canonical: "/reach-us" },
};

export default function Page() {
  return (
    <>
      <Script
        id="contact-schema"
        type="application/ld+json"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Reach Us – Jobzenter Chennai",
            url: "https://jobzenter.in/reach-us",
            description:
              "Contact Jobzenter in Pallikaranai, Chennai for course inquiries, support, admissions, and placement assistance.",
            publisher: {
              "@type": "Organization",
              name: "Jobzenter",
              url: "https://jobzenter.in",
              logo: "https://jobzenter.in/logo.webp",
            },
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+91 90577 70577",
              contactType: "customer service",
              areaServed: "IN",
              availableLanguage: ["English", "Tamil"],
            },
          }),
        }}
      />

      <div className="container pt-3">
        <p className="mb-3">
          <GoogleRating />
        </p>
      </div>
      <ReachUs />
    </>
  );
}
