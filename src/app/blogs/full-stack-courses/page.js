import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/Fullstack";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "Full Stack Development: Master Front-End and Back-End | Jobzenter Blog",
  description:
    "Streamline your workflow and boost your career with Full Stack Development training covering front-end and back-end skills.",
  alternates: { canonical: "/blogs/full-stack-courses" },
  openGraph: {
    title: "Full Stack Development: Master Front-End and Back-End",
    description:
      "Streamline your workflow and boost your career with Full Stack Development training covering front-end and back-end skills.",
    url: "https://jobzenter.in/blogs/full-stack-courses",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/full%20stack.webp",
        alt: "Full Stack Development",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/full-stack-courses" />
      <BlogPost />
      <MorePosts currentPostId={1} />
    </div>
  );
};

export default SingleBlogPage;