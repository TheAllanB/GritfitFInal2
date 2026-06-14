import { AboutTemplate } from "@/components/site/about-template";
import { rushAbout } from "@/lib/content";

export default function RushAboutPage() {
  return <AboutTemplate content={rushAbout} />;
}
