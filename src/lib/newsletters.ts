import "server-only";
import { query } from "@/lib/db";
import { MONTHS } from "@/lib/content-constants";

export { MONTHS };


/** Shape used by the public newsletters page. */
export interface NewsletterItem {
  id: number;
  title: string;
  subtitle: string;
  month: string;
  year: string;
  description: string;
  image: string;
  link: string;
}

/** Full row, used by the admin dashboard. */
export interface NewsletterRow {
  id: number;
  title: string;
  subtitle: string;
  month: number;
  year: number;
  description: string;
  image: string;
  link: string;
  published: boolean;
  updated_at: Date;
}

/** Published newsletters, newest first. */
export async function getNewsletters(): Promise<NewsletterItem[]> {
  const rows = await query<NewsletterRow>(
    `SELECT * FROM newsletters WHERE published ORDER BY year DESC, month DESC, id DESC`
  );
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    subtitle: r.subtitle,
    month: MONTHS[r.month - 1],
    year: String(r.year),
    description: r.description,
    image: r.image,
    link: r.link,
  }));
}
