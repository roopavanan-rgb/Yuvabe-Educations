import { requireAdmin } from "@/lib/auth";
import NewsletterForm from "../../../_components/NewsletterForm";

export default async function NewNewsletterPage() {
  await requireAdmin();
  const now = new Date();
  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-2xl font-semibold">New newsletter</h1>
      <NewsletterForm
        initial={{
          title: "YUVABEAT",
          subtitle: "",
          month: now.getMonth() + 1,
          year: now.getFullYear(),
          description: "",
          image: "",
          link: "",
          published: true,
        }}
      />
    </div>
  );
}
