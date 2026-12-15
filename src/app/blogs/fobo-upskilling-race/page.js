import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/fobo-upskilling-race";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "Is FOBO Fueling the Upskilling Race in 2026? | Jobzenter Blog",
  description:
    "Explore how FOBO (Fear of Becoming Obsolete) is pushing professionals to upskill faster in 2026.",
  alternates: { canonical: "/blogs/fobo-upskilling-race" },
  openGraph: {
    title: "Is FOBO Fueling the Upskilling Race in 2026?",
    description:
      "Explore how FOBO (Fear of Becoming Obsolete) is pushing professionals to upskill faster in 2026.",
    url: "https://jobzenter.in/blogs/fobo-upskilling-race",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/fobo.webp",
        alt: "FOBO Upskilling Race",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/fobo-upskilling-race" />
      <BlogPost />
      <MorePosts />
    </div>
  );
};

export default SingleBlogPage;