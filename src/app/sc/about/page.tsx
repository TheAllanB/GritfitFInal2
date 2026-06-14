import { AboutTemplate } from "@/components/site/about-template";
import { scAbout } from "@/lib/content";

export default function ScAboutPage() {
  return <AboutTemplate content={scAbout} />;
}
