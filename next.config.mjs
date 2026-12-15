import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
  reactCompiler: true,
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "react-icons",
      "react-icons/bs",
      "framer-motion",
      "@fortawesome/free-solid-svg-icons",
    ],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
    ],
  },

  async redirects() {
    return [
      // 1. Specific Page Redirects (MUST BE FIRST)
      {
        source: "/terms.html",
        destination: "/terms-conditions",
        permanent: true,
      },
      {
        source: "/privacy-policy.html",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/about.html",
        destination: "/aboutus",
        permanent: true,
      },

      // 2. Force www → non-www
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.jobzenter.in" }],
        destination: "https://jobzenter.in/:path*",
        permanent: true,
      },

      // 3. Generic .html cleanup (MUST BE LAST)
      {
        source: "/:path*.html",
        destination: "/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
