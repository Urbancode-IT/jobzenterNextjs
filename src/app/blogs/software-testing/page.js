import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/SoftwareTesting";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "Software Testing: The Backbone of High-Quality Software | Jobzenter Blog",
  description:
    "Boost your career with software testing skills and learn why testing is essential for high-quality software delivery.",
  alternates: { canonical: "/blogs/software-testing" },
  openGraph: {
    title: "Software Testing: The Backbone of High-Quality Software",
    description:
      "Boost your career with software testing skills and learn why testing is essential for high-quality software delivery.",
    url: "https://jobzenter.in/blogs/software-testing",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/software%20testing.webp",
        alt: "Software Testing",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/software-testing" />
      <BlogPost />
      <MorePosts />
    </div>
  );
};

export default SingleBlogPage;