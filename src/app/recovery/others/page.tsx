import { AboutTemplate } from "@/components/site/about-template";
import { detail } from "@/lib/content";

export default function RecoveryOthersPage() {
  return <AboutTemplate content={detail["others"]} />;
}
