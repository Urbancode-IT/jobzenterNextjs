import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/AutomationTesting";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "Automation Testing Certification Career Path 2026 | Jobzenter Blog",
  description:
    "Boost your software testing career with Automation Testing Certification guidance for high-demand roles in 2026.",
  alternates: { canonical: "/blogs/automation-testing" },
  openGraph: {
    title: "Automation Testing Certification Career Path 2026",
    description:
      "Boost your software testing career with Automation Testing Certification guidance for high-demand roles in 2026.",
    url: "https://jobzenter.in/blogs/automation-testing",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/automation.webp",
        alt: "Automation Testing",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/automation-testing" />
      <BlogPost />
      <MorePosts />
    </div>
  );
};

export default SingleBlogPage;