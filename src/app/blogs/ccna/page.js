import dynamic from "next/dynamic";
import BlogPost from "@/components/blogs/Ccna";
import BlogArticleJsonLd from "@/components/seo/BlogArticleJsonLd";

const MorePosts = dynamic(() => import("@/components/blogs/MorePosts"));

export const metadata = {
  title: "Cisco Certified Network Associate (CCNA) Career Guide | Jobzenter Blog",
  description:
    "Become a Cisco Certified Network Associate and open doors to global networking career opportunities.",
  alternates: { canonical: "/blogs/ccna" },
  openGraph: {
    title: "Cisco Certified Network Associate (CCNA) Career Guide",
    description:
      "Become a Cisco Certified Network Associate and open doors to global networking career opportunities.",
    url: "https://jobzenter.in/blogs/ccna",
    siteName: "Jobzenter",
    type: "article",
    images: [
      {
        url: "https://jobzenter.in/blogs/CCNA.webp",
        alt: "CCNA",
      },
    ],
  },
};

const SingleBlogPage = () => {
  return (
    <div>
      <BlogArticleJsonLd path="/blogs/ccna" />
      <BlogPost />
      <MorePosts />
    </div>
  );
};

export default SingleBlogPage;