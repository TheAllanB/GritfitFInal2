import { AboutTemplate } from "@/components/site/about-template";
import { amenitiesAbout } from "@/lib/content";

export default function AmenitiesAboutPage() {
  return <AboutTemplate content={amenitiesAbout} />;
}
