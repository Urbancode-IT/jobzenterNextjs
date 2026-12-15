import HomePageContent from "@/components/HomePageContent";
import { getHomeLocationMetadata } from "@/lib/seo/homeLocations";

export const metadata = getHomeLocationMetadata("pallikaranai");

export default function PallikaranaiHomePage() {
  return <HomePageContent location="pallikaranai" />;
}
