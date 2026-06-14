import { AboutTemplate } from "@/components/site/about-template";
import { detail } from "@/lib/content";

export default function ColdPlungePage() {
  return <AboutTemplate content={detail["cold-plunge"]} />;
}
