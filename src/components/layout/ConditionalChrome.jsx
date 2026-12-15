"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";

const Footer = dynamic(() => import("@/components/Footer"));
const ConditionalQuestions = dynamic(
  () => import("@/components/courses/ConditionalQuestions")
);

/**
 * Hides public site chrome on admin routes (e.g. /lead-admin).
 */
export default function ConditionalChrome({ children }) {
  const pathname = usePathname() || "";
  const isBareAdmin = pathname.startsWith("/lead-admin");

  if (isBareAdmin) {
    return <div className="lead-admin-shell">{children}</div>;
  }

  return (
    <>
      <Navbar />
      <main className="site-main">{children}</main>
      <ConditionalQuestions />
      <Footer />
    </>
  );
}
