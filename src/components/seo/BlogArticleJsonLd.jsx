import { recentBlogs } from "@/components/blogs/blogsData";
import JsonLd from "@/components/seo/JsonLd";
import {
  articleSchema,
  breadcrumbSchema,
  parseBlogDate,
} from "@/lib/seo/structuredData";

export default function BlogArticleJsonLd({ path }) {
  const blog = recentBlogs.find((item) => item.link === path);
  if (!blog) return null;

  const iso = parseBlogDate(blog.date);

  return (
    <JsonLd
      id={`blog-article-${blog.id}`}
      data={[
        articleSchema({
          title: blog.title,
          description: blog.description,
          path: blog.link,
          image: blog.image,
          datePublished: iso,
          dateModified: iso,
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
          { name: blog.title, path: blog.link },
        ]),
      ]}
    />
  );
}
