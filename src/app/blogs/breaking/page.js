import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/Breaking";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "Breaking Into the Tech Industry in 2025 | Jobzenter Blog",
  description:
    "Discover essential career tips for breaking into the tech industry in 2025.",
  alternates: { canonical: "/blogs/breaking" },
  openGraph: {
    title: "Breaking Into the Tech Industry in 2025",
    description:
      "Discover essential career tips for breaking into the tech industry in 2025.",
    url: "https://jobzenter.in/blogs/breaking",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/Breaking.webp",
        alt: "Breaking Into Tech",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/breaking" />
      <BlogPost />
      <MorePosts />
    </div>
  );
};

export default SingleBlogPage;