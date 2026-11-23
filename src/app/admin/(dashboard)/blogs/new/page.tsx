import { requireAdmin } from "@/lib/auth";
import BlogForm from "../../../_components/BlogForm";

export default async function NewBlogPage() {
  await requireAdmin();
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }); // YYYY-MM-DD
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">New blog post</h1>
      <BlogForm
        initial={{
          slug: "",
          title: "",
          excerpt: "",
          content: "",
          featured_image: "",
          image_position: "center",
          date_published: today,
          reading_time: "3 mins",
          categories: [],
          tags: [],
          is_featured: false,
          published: true,
        }}
      />
    </div>
  );
}
