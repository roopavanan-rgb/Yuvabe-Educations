import Link from "next/link";
import { notFound } from "next/navigation";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import type { BlogRow } from "@/lib/blogs";
import { deleteBlogAction } from "../../../actions";
import BlogForm from "../../../_components/BlogForm";
import DeleteButton from "../../../_components/DeleteButton";

export default async function EditBlogPage(props: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await props.params).id);
  if (!Number.isInteger(id)) notFound();
  const [b] = await query<BlogRow>("SELECT * FROM blogs WHERE id = $1", [id]);
  if (!b) notFound();

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Edit blog post</h1>
        <div className="flex items-center gap-2">
          {b.published && (
            <Link href={`/stories/blogs/${b.slug}`} target="_blank" className="text-sm text-[#592AC7] hover:underline">
              View on site ↗
            </Link>
          )}
          <DeleteButton id={b.id} action={deleteBlogAction} what="post" />
        </div>
      </div>
      <BlogForm
        initial={{
          id: b.id,
          slug: b.slug,
          title: b.title,
          excerpt: b.excerpt,
          content: b.content,
          featured_image: b.featured_image,
          image_position: b.image_position,
          date_published: b.date_published.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }),
          reading_time: b.reading_time,
          categories: b.categories,
          tags: b.tags,
          is_featured: b.is_featured,
          published: b.published,
        }}
      />
    </div>
  );
}
