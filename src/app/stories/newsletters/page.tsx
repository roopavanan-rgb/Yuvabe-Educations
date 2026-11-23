import { getNewsletters } from "@/lib/newsletters";
import NewslettersClient from "./NewslettersClient";

export default function NewslettersPage() {
  return <NewslettersClient newsletters={getNewsletters()} />;
}
