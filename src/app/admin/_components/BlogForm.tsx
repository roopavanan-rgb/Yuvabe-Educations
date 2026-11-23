"use client";

import Link from "next/link";
import { startTransition, useActionState, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { saveBlogAction, uploadImageAction } from "../actions";
import { BLOG_CATEGORIES } from "@/lib/content-constants";
import ImageInput from "./ImageInput";
import { errorClass, hintClass, inputClass, labelClass, primaryButton, secondaryButton } from "./styles";

export type BlogFormValues = {
  id?: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featured_image: string;
  image_position: string;
  date_published: string; // YYYY-MM-DD
  reading_time: string;
  categories: string[];
  tags: string[];
  is_featured: boolean;
  published: boolean;
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);

export default function BlogForm({ initial }: { initial: BlogFormValues }) {
  const [state, action, pending] = useActionState(saveBlogAction, undefined);
  const err = (k: string) => state?.fieldErrors?.[k];

  // New posts: the URL follows the title until it is edited by hand
  const [slug, setSlug] = useState(initial.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [content, setContent] = useState(initial.content);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [inserting, setInserting] = useState(false);
  const [insertError, setInsertError] = useState("");
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function insertImage(file: File | undefined) {
    if (!file) return;
    setInserting(true);
    setInsertError("");
    const fd = new FormData();
    fd.set("file", file);
    fd.set("folder", "blogs");
    try {
      const res = await uploadImageAction(fd);
      if (res.error) return setInsertError(res.error);
      const el = contentRef.current;
      const at = el ? el.selectionStart : content.length;
      const snippet = `\n\n![${file.name.replace(/\.[^.]+$/, "")}](${res.url})\n\n`;
      setContent((c) => c.slice(0, at) + snippet + c.slice(at));
    } catch {
      setInsertError("Upload failed. The image may be too large (max 8 MB).");
    } finally {
      setInserting(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <form
      // Submitted manually so React does not clear the fields when validation fails
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="grid gap-6 lg:grid-cols-[1fr_320px]"
    >
      {initial.id && <input type="hidden" name="id" value={initial.id} />}

      {/* Main column */}
      <div className="space-y-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <div>
          <label htmlFor="title" className={labelClass}>Title</label>
          <input
            id="title"
            name="title"
            defaultValue={initial.title}
            onChange={(e) => !slugTouched && setSlug(slugify(e.target.value))}
            className={`${inputClass} text-base`}
          />
          {err("title") && <p className={errorClass}>{err("title")}</p>}
        </div>

        <div>
          <label htmlFor="slug" className={labelClass}>Page URL</label>
          <div className="flex items-center rounded-lg border border-gray-300 bg-gray-50 text-sm focus-within:border-[#592AC7]">
            <span className="whitespace-nowrap pl-3 text-gray-500">/stories/blogs/</span>
            <input
              id="slug"
              name="slug"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value.replace(/\s+/g, "-"));
              }}
              className="w-full rounded-r-lg bg-white px-2 py-2 focus:outline-none"
            />
          </div>
          {initial.id && <p className={hintClass}>Changing the URL breaks links already shared to this post.</p>}
          {err("slug") && <p className={errorClass}>{err("slug")}</p>}
        </div>

        <div>
          <label htmlFor="excerpt" className={labelClass}>Excerpt</label>
          <textarea id="excerpt" name="excerpt" rows={3} defaultValue={initial.excerpt} className={inputClass} />
          <p className={hintClass}>Shown on the blog list and in link previews.</p>
          {err("excerpt") && <p className={errorClass}>{err("excerpt")}</p>}
        </div>

        <div>
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <span className={labelClass}>Content</span>
            <div className="flex items-center gap-2">
              <label className="cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-[#592AC7] hover:bg-[#592AC7]/10">
                {inserting ? "Uploading…" : "+ Insert image"}
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                  className="sr-only"
                  disabled={inserting}
                  onChange={(e) => insertImage(e.target.files?.[0])}
                />
              </label>
              <div className="flex rounded-lg bg-gray-100 p-0.5 text-xs">
                {(["write", "preview"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`rounded-md px-3 py-1 capitalize ${tab === t ? "bg-white font-semibold shadow-xs" : "text-gray-600"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <textarea
            ref={contentRef}
            name="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={24}
            className={`${inputClass} font-mono text-[13px] leading-6 ${tab === "write" ? "" : "hidden"}`}
          />
          {tab === "preview" && (
            <div className="prose max-w-none rounded-lg border border-gray-200 p-4 blog">
              <ReactMarkdown>{content || "*Nothing to preview yet.*"}</ReactMarkdown>
            </div>
          )}
          <p className={hintClass}>
            Markdown: <code>## Heading</code>, <code>**bold**</code>, <code>*italic*</code>, <code>[link](https://…)</code>,
            <code> - list item</code>. A blank line starts a new paragraph.
          </p>
          {insertError && <p className={errorClass}>{insertError}</p>}
          {err("content") && <p className={errorClass}>{err("content")}</p>}
        </div>
      </div>

      {/* Side column */}
      <div className="space-y-6">
        <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="published" defaultChecked={initial.published} className="h-4 w-4 accent-[#592AC7]" />
            Published (uncheck to keep as draft)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="is_featured" defaultChecked={initial.is_featured} className="h-4 w-4 accent-[#592AC7]" />
            Featured in the blog slider
          </label>
          {state?.error && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
          )}
          <div className="flex gap-2">
            <button type="submit" disabled={pending || inserting} className={primaryButton}>
              {pending ? "Saving…" : "Save post"}
            </button>
            <Link href="/admin/blogs" className={secondaryButton}>Cancel</Link>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <ImageInput
            name="featured_image"
            label="Featured image"
            folder="blogs"
            defaultValue={initial.featured_image}
            error={err("featured_image")}
          />
          <div>
            <label htmlFor="image_position" className={labelClass}>Image focus</label>
            <select id="image_position" name="image_position" defaultValue={initial.image_position} className={inputClass}>
              {["center", "top", "bottom", "left", "right"].map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
              {!["center", "top", "bottom", "left", "right"].includes(initial.image_position) && (
                <option value={initial.image_position}>{initial.image_position}</option>
              )}
            </select>
            <p className={hintClass}>Which part of the image stays visible when it&apos;s cropped.</p>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <div>
            <label htmlFor="date_published" className={labelClass}>Publish date</label>
            <input id="date_published" name="date_published" type="date" defaultValue={initial.date_published} className={inputClass} />
            {err("date_published") && <p className={errorClass}>{err("date_published")}</p>}
          </div>
          <div>
            <label htmlFor="reading_time" className={labelClass}>Reading time</label>
            <input id="reading_time" name="reading_time" defaultValue={initial.reading_time} placeholder="3 mins" className={inputClass} />
          </div>
          <fieldset>
            <legend className={labelClass}>Categories</legend>
            <div className="space-y-1.5">
              {BLOG_CATEGORIES.map((c) => (
                <label key={c.value} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="categories"
                    value={c.value}
                    defaultChecked={initial.categories.includes(c.value)}
                    className="h-4 w-4 accent-[#592AC7]"
                  />
                  {c.label}
                </label>
              ))}
            </div>
            {err("categories") && <p className={errorClass}>{err("categories")}</p>}
          </fieldset>
          <div>
            <label htmlFor="tags" className={labelClass}>Tags</label>
            <input id="tags" name="tags" defaultValue={initial.tags.join(", ")} placeholder="youth, education" className={inputClass} />
            <p className={hintClass}>Separate with commas.</p>
          </div>
        </div>
      </div>
    </form>
  );
}
