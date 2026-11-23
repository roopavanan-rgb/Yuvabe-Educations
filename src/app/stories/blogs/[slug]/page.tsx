// app/stories/blogs/[slug]/page.tsx

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { getPostBySlug, getPublishedSlugs } from "@/lib/blogs";

// Rebuilt on demand when a post is saved in /admin; hourly as a fallback.
// Posts added after a deploy are rendered on their first visit.
export const revalidate = 3600;

type BlogPageParams = Promise<{ slug: string }>;

interface BlogPostPageProps {
  params: BlogPageParams;
}

export async function generateStaticParams() {
  return (await getPublishedSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt.replace(/<[^>]+>/g, "").slice(0, 160),
    openGraph: post.featuredImage ? { images: [post.featuredImage] } : undefined,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-color py-32 blog-single overflow-hidden">
      <div className="max-w-[1240px] flex flex-col m-auto gap-y-4  px-5 md:px-8 xl:px-0">
        {/* Date & Reading Time */}
        <div className="flex flex-row gap-x-2 justify-center">
          <p className="font-secondary text-[18px]">
            {new Date(post.datePublished).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
          <p>.</p>
          <p className="font-secondary text-[18px]">{post.readingTime || "3 mins"}</p>
        </div>

        {/* Title */}
        <h1 className="text-[#592AC7] text-3xl md:text-4xl lg:text-5xl leading-[120%] font-semibold text-center font-primary lg:max-w-[30ch] m-auto">
          {post.title}
        </h1>

        {/* Markdown Content */}
        <article className="prose lg:prose-lg max-w-none mt-10 mx-auto blog">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
