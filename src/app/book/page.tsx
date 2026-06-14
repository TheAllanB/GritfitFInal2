import { AboutTemplate } from "@/components/site/about-template";
import { book } from "@/lib/content";

export default function BookPage() {
  return <AboutTemplate content={book} />;
}
