import { getNewsletters } from "@/lib/newsletters";
import NewslettersClient from "./NewslettersClient";

// Rebuilt on demand when a newsletter is saved in /admin; hourly as a fallback
export const revalidate = 3600;

export default async function NewslettersPage() {
  return <NewslettersClient newsletters={await getNewsletters()} />;
}
