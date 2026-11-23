"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { requireAdmin, signIn, signOut } from "@/lib/auth";
import { uploadImage } from "@/lib/storage";
import { BLOG_CATEGORIES } from "@/lib/content-constants";

export type FormState = { error?: string; fieldErrors?: Record<string, string> } | undefined;

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

// ── Auth ────────────────────────────────────────────────────────────────────

export async function loginAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email");
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || null;
  const result = await signIn(email, password, ip);
  if (result === "locked") return { error: "Too many failed attempts. Please wait 15 minutes and try again." };
  if (result === "invalid") return { error: "Incorrect email or password." };

  const next = str(fd, "next");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logoutAction() {
  await signOut();
  redirect("/admin/login");
}

// ── Images ──────────────────────────────────────────────────────────────────

export async function uploadImageAction(
  fd: FormData
): Promise<{ url: string; error?: undefined } | { error: string; url?: undefined }> {
  await requireAdmin();
  const file = fd.get("file");
  const folder = fd.get("folder") === "newsletters" ? "newsletters" : "blogs";
  if (!(file instanceof File) || file.size === 0) return { error: "Choose an image to upload." };
  try {
    return { url: await uploadImage(file, folder) };
  } catch (err) {
    console.error("Image upload failed", err);
    return { error: err instanceof Error ? err.message : "Upload failed." };
  }
}

// ── Newsletters ─────────────────────────────────────────────────────────────

function revalidateNewsletters() {
  revalidatePath("/stories/newsletters");
}

export async function saveNewsletterAction(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("id")) || null;
  const data = {
    title: str(fd, "title") || "YUVABEAT",
    subtitle: str(fd, "subtitle"),
    month: Number(fd.get("month")),
    year: Number(fd.get("year")),
    description: str(fd, "description"),
    image: str(fd, "image"),
    link: str(fd, "link"),
    published: fd.get("published") === "on",
  };

  const fieldErrors: Record<string, string> = {};
  if (!data.subtitle) fieldErrors.subtitle = "Enter the headline.";
  if (!(data.month >= 1 && data.month <= 12)) fieldErrors.month = "Choose a month.";
  if (!(data.year >= 2000 && data.year <= 2100)) fieldErrors.year = "Enter a 4-digit year.";
  if (!data.description) fieldErrors.description = "Enter a short description.";
  if (!data.image) fieldErrors.image = "Upload a cover image.";
  if (!/^https?:\/\/\S+$/.test(data.link)) fieldErrors.link = "Enter the full link, starting with https://";
  if (Object.keys(fieldErrors).length) return { error: "Please fix the highlighted fields.", fieldErrors };

  const values = [data.title, data.subtitle, data.month, data.year, data.description, data.image, data.link, data.published];
  if (id) {
    await query(
      `UPDATE newsletters SET title=$1, subtitle=$2, month=$3, year=$4, description=$5, image=$6, link=$7,
              published=$8, updated_at=now() WHERE id=$9`,
      [...values, id]
    );
  } else {
    await query(
      `INSERT INTO newsletters (title, subtitle, month, year, description, image, link, published)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      values
    );
  }
  revalidateNewsletters();
  redirect("/admin/newsletters?saved=1");
}

export async function deleteNewsletterAction(fd: FormData) {
  await requireAdmin();
  await query("DELETE FROM newsletters WHERE id = $1", [Number(fd.get("id"))]);
  revalidateNewsletters();
  redirect("/admin/newsletters?deleted=1");
}

// ── Blogs ───────────────────────────────────────────────────────────────────

function revalidateBlog(...slugs: (string | null | undefined)[]) {
  revalidatePath("/stories/blogs");
  for (const slug of slugs) if (slug) revalidatePath(`/stories/blogs/${slug}`);
}

const CATEGORY_VALUES = new Set(BLOG_CATEGORIES.map((c) => c.value));

export async function saveBlogAction(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("id")) || null;
  const date = str(fd, "date_published");
  const data = {
    slug: str(fd, "slug"),
    title: str(fd, "title"),
    excerpt: str(fd, "excerpt"),
    content: String(fd.get("content") ?? "").replace(/\r\n/g, "\n").trim(),
    featured_image: str(fd, "featured_image"),
    image_position: str(fd, "image_position") || "center",
    reading_time: str(fd, "reading_time") || "3 mins",
    categories: fd.getAll("categories").map(String).filter((c) => CATEGORY_VALUES.has(c)),
    tags: str(fd, "tags")
      .split(",")
      .map((t) => t.trim().toLowerCase().replace(/\s+/g, "-"))
      .filter(Boolean),
    is_featured: fd.get("is_featured") === "on",
    published: fd.get("published") === "on",
  };

  const fieldErrors: Record<string, string> = {};
  if (!data.title) fieldErrors.title = "Enter a title.";
  if (!/^[A-Za-z0-9]+(?:-+[A-Za-z0-9]+)*-?$/.test(data.slug))
    fieldErrors.slug = "Use only letters, numbers and dashes, e.g. my-new-post";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fieldErrors.date_published = "Choose the publish date.";
  if (!data.excerpt) fieldErrors.excerpt = "Enter a short excerpt.";
  if (!data.content) fieldErrors.content = "Write the post.";
  if (!data.featured_image) fieldErrors.featured_image = "Upload a featured image.";
  if (!data.categories.length) fieldErrors.categories = "Choose at least one category.";

  if (!fieldErrors.slug) {
    const [taken] = await query("SELECT 1 FROM blogs WHERE slug = $1 AND id IS DISTINCT FROM $2", [data.slug, id]);
    if (taken) fieldErrors.slug = "Another post already uses this URL.";
  }
  if (Object.keys(fieldErrors).length) return { error: "Please fix the highlighted fields.", fieldErrors };

  // Dates are picked in India time; store midnight IST
  const datePublished = `${date}T00:00:00+05:30`;
  const values = [
    data.slug, data.title, data.excerpt, data.content, data.featured_image, data.image_position,
    datePublished, data.reading_time, data.categories, data.tags, data.is_featured, data.published,
  ];

  let oldSlug: string | undefined;
  if (id) {
    const [old] = await query<{ slug: string }>("SELECT slug FROM blogs WHERE id = $1", [id]);
    oldSlug = old?.slug;
    await query(
      `UPDATE blogs SET slug=$1, title=$2, excerpt=$3, content=$4, featured_image=$5, image_position=$6,
              date_published=$7, reading_time=$8, categories=$9, tags=$10, is_featured=$11, published=$12,
              updated_at=now() WHERE id=$13`,
      [...values, id]
    );
  } else {
    await query(
      `INSERT INTO blogs (slug, title, excerpt, content, featured_image, image_position, date_published,
                          reading_time, categories, tags, is_featured, published)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
      values
    );
  }
  revalidateBlog(data.slug, oldSlug);
  redirect("/admin/blogs?saved=1");
}

export async function deleteBlogAction(fd: FormData) {
  await requireAdmin();
  const [row] = await query<{ slug: string }>("DELETE FROM blogs WHERE id = $1 RETURNING slug", [
    Number(fd.get("id")),
  ]);
  revalidateBlog(row?.slug);
  redirect("/admin/blogs?deleted=1");
}
