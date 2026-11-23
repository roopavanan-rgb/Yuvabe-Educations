import "server-only";
import { query } from "@/lib/db";

export { BLOG_CATEGORIES } from "@/lib/content-constants";

/** Shape used by the public blog pages (field names match the old Markdown frontmatter). */
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  imagePosition: string;
  datePublished: string;
  readingTime: string;
  category: string[];
  tags: string[];
  isfeaturedpost: boolean;
}

/** Full row, used by the admin dashboard. */
export interface BlogRow {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featured_image: string;
  image_position: string;
  date_published: Date;
  reading_time: string;
  categories: string[];
  tags: string[];
  is_featured: boolean;
  published: boolean;
  updated_at: Date;
}

function toPost(r: BlogRow): BlogPost {
  return {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    content: r.content,
    featuredImage: r.featured_image,
    imagePosition: r.image_position || "center",
    datePublished: r.date_published.toISOString(),
    readingTime: r.reading_time,
    category: r.categories,
    tags: r.tags,
    isfeaturedpost: r.is_featured,
  };
}

/** Published posts, newest first. Leaves out the body to keep list pages light. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const rows = await query<BlogRow>(
    `SELECT id, slug, title, excerpt, '' AS content, featured_image, image_position, date_published,
            reading_time, categories, tags, is_featured, published, updated_at
       FROM blogs WHERE published ORDER BY date_published DESC`
  );
  return rows.map(toPost);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const [row] = await query<BlogRow>("SELECT * FROM blogs WHERE slug = $1 AND published", [slug]);
  return row ? toPost(row) : null;
}

export async function getPublishedSlugs(): Promise<string[]> {
  const rows = await query<{ slug: string }>("SELECT slug FROM blogs WHERE published");
  return rows.map((r) => r.slug);
}
