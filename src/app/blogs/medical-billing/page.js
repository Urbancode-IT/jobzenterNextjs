import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/MedicalBilling";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "Medical Billing: A High-Demand Healthcare Career Path | Jobzenter Blog",
  description:
    "Launch your career in medical billing and turn healthcare expertise into a high-demand professional path.",
  alternates: { canonical: "/blogs/medical-billing" },
  openGraph: {
    title: "Medical Billing: A High-Demand Healthcare Career Path",
    description:
      "Launch your career in medical billing and turn healthcare expertise into a high-demand professional path.",
    url: "https://jobzenter.in/blogs/medical-billing",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/medical-billing-v3.webp",
        alt: "Medical Billing",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/medical-billing" />
      <BlogPost />
      <MorePosts />
    </div>
  );
};

export default SingleBlogPage;