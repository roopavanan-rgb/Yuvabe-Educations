import fs from "fs";
import path from "path";

/** One newsletter issue, stored as content/newsletters/<file>.json and edited in TinaCMS. */
export interface NewsletterItem {
  slug: string;
  title: string;
  subtitle: string;
  month: string;
  year: string;
  description: string;
  image: string;
  link: string;
}

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const NEWSLETTER_DIR = path.join(process.cwd(), "content/newsletters");

/** All newsletters, newest first. */
export function getNewsletters(): NewsletterItem[] {
  return fs
    .readdirSync(NEWSLETTER_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((file) => {
      const data = JSON.parse(fs.readFileSync(path.join(NEWSLETTER_DIR, file), "utf-8"));
      return {
        slug: file.replace(/\.json$/, ""),
        title: data.title ?? "YUVABEAT",
        subtitle: data.subtitle ?? "",
        month: data.month ?? "",
        year: String(data.year ?? ""),
        description: data.description ?? "",
        image: data.image ?? "",
        link: data.link ?? "",
      };
    })
    .sort(
      (a, b) =>
        Number(b.year) - Number(a.year) || MONTHS.indexOf(b.month) - MONTHS.indexOf(a.month)
    );
}
