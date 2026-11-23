import { notFound } from "next/navigation";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import type { NewsletterRow } from "@/lib/newsletters";
import { deleteNewsletterAction } from "../../../actions";
import NewsletterForm from "../../../_components/NewsletterForm";
import DeleteButton from "../../../_components/DeleteButton";

export default async function EditNewsletterPage(props: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await props.params).id);
  if (!Number.isInteger(id)) notFound();
  const [n] = await query<NewsletterRow>("SELECT * FROM newsletters WHERE id = $1", [id]);
  if (!n) notFound();

  return (
    <div className="max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Edit newsletter</h1>
        <DeleteButton id={n.id} action={deleteNewsletterAction} what="newsletter" />
      </div>
      <NewsletterForm
        initial={{
          id: n.id,
          title: n.title,
          subtitle: n.subtitle,
          month: n.month,
          year: n.year,
          description: n.description,
          image: n.image,
          link: n.link,
          published: n.published,
        }}
      />
    </div>
  );
}
