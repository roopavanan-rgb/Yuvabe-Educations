import Link from "next/link";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { MONTHS } from "@/lib/content-constants";
import type { NewsletterRow } from "@/lib/newsletters";
import { primaryButton } from "../../_components/styles";
import Flash from "../../_components/Flash";

export default async function NewslettersAdmin(props: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  await requireAdmin();
  const sp = await props.searchParams;
  const rows = await query<NewsletterRow>(
    "SELECT * FROM newsletters ORDER BY year DESC, month DESC, id DESC"
  );

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Newsletters</h1>
        <Link href="/admin/newsletters/new" className={primaryButton}>+ New newsletter</Link>
      </div>
      <Flash {...sp} />
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <ul className="divide-y divide-gray-100">
          {rows.map((n) => (
            <li key={n.id}>
              <Link href={`/admin/newsletters/${n.id}`} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.image} alt="" className="h-12 w-20 flex-none rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{n.subtitle}</p>
                  <p className="text-sm text-gray-500">
                    {MONTHS[n.month - 1]} {n.year}
                  </p>
                </div>
                {!n.published && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">Hidden</span>
                )}
              </Link>
            </li>
          ))}
          {rows.length === 0 && <li className="px-4 py-8 text-center text-gray-500">No newsletters yet.</li>}
        </ul>
      </div>
    </div>
  );
}
