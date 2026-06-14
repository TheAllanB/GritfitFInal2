import { AboutTemplate } from "@/components/site/about-template";
import { detail } from "@/lib/content";

export default function PostnatalPage() {
  return <AboutTemplate content={detail["postnatal"]} />;
}
