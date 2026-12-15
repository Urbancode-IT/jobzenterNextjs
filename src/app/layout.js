import "bootstrap/dist/css/bootstrap.min.css";
import BootstrapClient from "@/lib/bootstrap";
import ConditionalChrome from "@/components/layout/ConditionalChrome";
import JsonLd from "@/components/seo/JsonLd";
import { inter, manrope } from "@/lib/fonts";
import { rootEntityGraph } from "@/lib/seo/structuredData";
import "./globals.css";

import Script from "next/script";

export const metadata = {
  metadataBase: new URL("https://jobzenter.in"),
  title: {
    default:
      "Jobzenter | IT Training, Courses & Placement Assistance in Chennai",
    template: "%s",
  },
  description:
    "Jobzenter provides hands-on IT training in Pallikaranai, Chennai — Software Testing, Full Stack, Cloud & DevOps, Data, and more — with interview prep, resume support, and placement assistance.",
  authors: [{ name: "Jobzenter" }],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Jobzenter | IT Training & Career Development",
    description:
      "Practical IT courses, career guidance, and placement assistance from Jobzenter in Chennai.",
    url: "https://jobzenter.in/",
    siteName: "Jobzenter",
    images: [
      {
        url: "https://jobzenter.in/logo.webp",
        width: 1200,
        height: 630,
        alt: "Jobzenter",
      },
    ],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jobzenter | IT Training & Career Development",
    description:
      "Hands-on IT courses with career support and placement assistance.",
    images: ["https://jobzenter.in/logo.webp"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${inter.className}`}>
      <head>
        <link
          rel="shortcut icon"
          href="/logo.webp"
          type="image/webp"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Jobzenter Blog RSS"
          href="/rss.xml"
        />
      </head>

      <body className={inter.className}>
        <BootstrapClient />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KBV4QZT2"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <ConditionalChrome>{children}</ConditionalChrome>

        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-E9Q04EY8H6"
        />
        <Script id="ga-script" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-E9Q04EY8H6');
          `}
        </Script>
        <Script id="gtm-script" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KBV4QZT2');
          `}
        </Script>
        <JsonLd id="jobzenter-entity-graph" data={rootEntityGraph()} />
      </body>
    </html>
  );
}
