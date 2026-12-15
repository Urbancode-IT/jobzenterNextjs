import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/Business";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "Business Intelligence: Unlock the Power of Data | Jobzenter Blog",
  description:
    "Transform your business with business intelligence skills and data-driven decision making.",
  alternates: { canonical: "/blogs/business-inteligence" },
  openGraph: {
    title: "Business Intelligence: Unlock the Power of Data",
    description:
      "Transform your business with business intelligence skills and data-driven decision making.",
    url: "https://jobzenter.in/blogs/business-inteligence",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/business.webp",
        alt: "Business Intelligence",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/business-inteligence" />
      <BlogPost />
      <MorePosts />
    </div>
  );
};

export default SingleBlogPage;