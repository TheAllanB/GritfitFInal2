import { AboutTemplate } from "@/components/site/about-template";
import { detail } from "@/lib/content";

export default function SaunaPage() {
  return <AboutTemplate content={detail["sauna"]} />;
}
