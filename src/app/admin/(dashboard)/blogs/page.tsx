import Link from "next/link";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import type { BlogRow } from "@/lib/blogs";
import { primaryButton } from "../../_components/styles";
import Flash from "../../_components/Flash";

export default async function BlogsAdmin(props: {
  searchParams: Promise<{ saved?: string; deleted?: string; q?: string }>;
}) {
  await requireAdmin();
  const sp = await props.searchParams;
  const q = sp.q?.trim() ?? "";
  const rows = await query<Pick<BlogRow, "id" | "slug" | "title" | "featured_image" | "date_published" | "published" | "is_featured">>(
    `SELECT id, slug, title, featured_image, date_published, published, is_featured FROM blogs
      WHERE $1 = '' OR title ILIKE '%' || $1 || '%'
      ORDER BY date_published DESC`,
    [q]
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Blog posts</h1>
        <div className="flex items-center gap-2">
          <form className="flex">
            <input
              name="q"
              defaultValue={q}
              placeholder="Search titles…"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          </form>
          <Link href="/admin/blogs/new" className={primaryButton}>+ New post</Link>
        </div>
      </div>
      <Flash saved={sp.saved} deleted={sp.deleted} />
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <ul className="divide-y divide-gray-100">
          {rows.map((b) => (
            <li key={b.id}>
              <Link href={`/admin/blogs/${b.id}`} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.featured_image} alt="" className="h-12 w-20 flex-none rounded-md bg-gray-100 object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{b.title}</p>
                  <p className="text-sm text-gray-500">
                    {b.date_published.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })}
                  </p>
                </div>
                <div className="flex gap-1">
                  {b.is_featured && (
                    <span className="rounded-full bg-[#592AC7]/10 px-2 py-0.5 text-xs font-medium text-[#592AC7]">Featured</span>
                  )}
                  {!b.published && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">Draft</span>
                  )}
                </div>
              </Link>
            </li>
          ))}
          {rows.length === 0 && <li className="px-4 py-8 text-center text-gray-500">No posts found.</li>}
        </ul>
      </div>
    </div>
  );
}
