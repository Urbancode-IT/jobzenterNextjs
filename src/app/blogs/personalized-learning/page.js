import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/PersonalizedLearning";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "How Personalized Learning Paths Improve Placement Outcomes | Jobzenter Blog",
  description:
    "Discover how personalized learning paths and adaptive education improve placement outcomes.",
  alternates: { canonical: "/blogs/personalized-learning" },
  openGraph: {
    title: "How Personalized Learning Paths Improve Placement Outcomes",
    description:
      "Discover how personalized learning paths and adaptive education improve placement outcomes.",
    url: "https://jobzenter.in/blogs/personalized-learning",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/learning.webp",
        alt: "Personalized Learning",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/personalized-learning" />
      <BlogPost />
      <MorePosts />
    </div>
  );
};

export default SingleBlogPage;