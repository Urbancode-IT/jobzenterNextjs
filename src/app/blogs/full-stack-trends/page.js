import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/FullStackTrends";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "Full Stack Development Trends to Watch in 2025 | Jobzenter Blog",
  description:
    "Explore the top full stack development trends shaping web development careers in 2025.",
  alternates: { canonical: "/blogs/full-stack-trends" },
  openGraph: {
    title: "Full Stack Development Trends to Watch in 2025",
    description:
      "Explore the top full stack development trends shaping web development careers in 2025.",
    url: "https://jobzenter.in/blogs/full-stack-trends",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/fullstack.webp",
        alt: "Full Stack Trends",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/full-stack-trends" />
      <BlogPost />
      <MorePosts />
    </div>
  );
};

export default SingleBlogPage;