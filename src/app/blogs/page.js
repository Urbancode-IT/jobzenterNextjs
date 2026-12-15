import dynamic from "next/dynamic";

const BlogsPageContent = dynamic(() => import("@/components/blogs/BlogsPageContent"));

export const metadata = {
  title: "Tech Blogs | Jobzenter – Insights & Inspiration",
  description:
    "Explore our latest tech blogs on Full Stack Development, AWS DevOps, Software Testing, CCNA, Medical Billing and more career-changing topics.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "Tech Blogs | Jobzenter",
    description:
      "Explore our latest tech blogs on Full Stack Development, AWS DevOps, Software Testing, CCNA, Medical Billing and more career-changing topics.",
    url: "https://jobzenter.in/blogs",
    siteName: "Jobzenter",
    type: "website",
    images: [{ url: "https://jobzenter.in/logo.webp", alt: "Jobzenter" }],
  },
};

const BlogsPage = () => {
  return <BlogsPageContent />;
};

export default BlogsPage;
