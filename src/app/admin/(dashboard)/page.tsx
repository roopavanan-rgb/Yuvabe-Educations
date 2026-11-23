import Link from "next/link";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { MONTHS } from "@/lib/content-constants";
import { primaryButton } from "../_components/styles";

export default async function AdminHome() {
  await requireAdmin();
  const [[counts], [latestNewsletter], [latestBlog]] = await Promise.all([
    query<{ blogs: number; drafts: number; newsletters: number }>(
      `SELECT (SELECT count(*) FROM blogs)::int AS blogs,
              (SELECT count(*) FROM blogs WHERE NOT published)::int AS drafts,
              (SELECT count(*) FROM newsletters)::int AS newsletters`
    ),
    query<{ subtitle: string; month: number; year: number }>(
      "SELECT subtitle, month, year FROM newsletters ORDER BY year DESC, month DESC, id DESC LIMIT 1"
    ),
    query<{ title: string; date_published: Date }>(
      "SELECT title, date_published FROM blogs ORDER BY date_published DESC LIMIT 1"
    ),
  ]);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Overview</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h2 className="text-sm font-medium text-gray-500">Blog posts</h2>
          <p className="mt-1 text-3xl font-semibold">{counts.blogs}</p>
          <p className="text-sm text-gray-600">
            {counts.drafts > 0 ? `${counts.drafts} draft${counts.drafts > 1 ? "s" : ""}` : "No drafts"}
            {latestBlog && <> · Latest: {latestBlog.title}</>}
          </p>
          <div className="mt-4 flex gap-2">
            <Link href="/admin/blogs/new" className={primaryButton}>New post</Link>
            <Link href="/admin/blogs" className="px-3 py-2 text-sm text-[#592AC7] hover:underline">All posts</Link>
          </div>
        </section>
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h2 className="text-sm font-medium text-gray-500">Newsletters</h2>
          <p className="mt-1 text-3xl font-semibold">{counts.newsletters}</p>
          <p className="text-sm text-gray-600">
            {latestNewsletter
              ? `Latest: ${MONTHS[latestNewsletter.month - 1]} ${latestNewsletter.year} · ${latestNewsletter.subtitle}`
              : "None yet"}
          </p>
          <div className="mt-4 flex gap-2">
            <Link href="/admin/newsletters/new" className={primaryButton}>New newsletter</Link>
            <Link href="/admin/newsletters" className="px-3 py-2 text-sm text-[#592AC7] hover:underline">
              All newsletters
            </Link>
          </div>
        </section>
      </div>
      <p className="text-sm text-gray-500">Changes appear on the website within a few seconds of saving.</p>
    </div>
  );
}
