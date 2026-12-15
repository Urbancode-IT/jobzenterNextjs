import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/Aws";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "Why AWS DevOps is the Future of Efficient Development | Jobzenter Blog",
  description:
    "Unlock the power of AWS DevOps and learn how cloud automation improves development and operations efficiency.",
  alternates: { canonical: "/blogs/aws-devops" },
  openGraph: {
    title: "Why AWS DevOps is the Future of Efficient Development",
    description:
      "Unlock the power of AWS DevOps and learn how cloud automation improves development and operations efficiency.",
    url: "https://jobzenter.in/blogs/aws-devops",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/aws.webp",
        alt: "AWS DevOps",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/aws-devops" />
      <BlogPost />
      <MorePosts />
    </div>
  );
};

export default SingleBlogPage;