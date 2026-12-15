import HomePageContent from "@/components/HomePageContent";
import { getHomeLocationMetadata } from "@/lib/seo/homeLocations";

export const metadata = getHomeLocationMetadata("chennai");

export default function Home() {
  return <HomePageContent location="chennai" />;
}
