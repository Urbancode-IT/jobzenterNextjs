export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/lead-admin",
          "/lead-admin/",
          "/api/admin",
          "/api/admin/",
          "/api/compiler-admin",
          "/api/compiler-admin/",
          "/compiler",
          "/compiler/",
        ],
      },
    ],
    sitemap: "https://jobzenter.in/sitemap.xml",
    host: "https://jobzenter.in",
  };
}
