"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { getCategoryByFilterKey } from "@/components/courses/courseCategories";
import { categorySeoPath } from "@/lib/seo/chennaiUrls";

/**
 * Old links like /courses?category=Testing must open the real category page.
 * Use a full navigation so Soft-nav redirect cannot hang on FAQ.
 */
export default function CategoryQueryRedirect() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const raw = searchParams.get("category");
    if (!raw) return;
    const matched = getCategoryByFilterKey(raw.trim());
    if (!matched) return;
    window.location.replace(categorySeoPath(matched));
  }, [searchParams]);

  return null;
}
