"use client";

import Link from "next/link";
import { startTransition, useActionState } from "react";
import { saveNewsletterAction } from "../actions";
import { MONTHS } from "@/lib/content-constants";
import ImageInput from "./ImageInput";
import { errorClass, hintClass, inputClass, labelClass, primaryButton, secondaryButton } from "./styles";

export type NewsletterFormValues = {
  id?: number;
  title: string;
  subtitle: string;
  month: number;
  year: number;
  description: string;
  image: string;
  link: string;
  published: boolean;
};

export default function NewsletterForm({ initial }: { initial: NewsletterFormValues }) {
  const [state, action, pending] = useActionState(saveNewsletterAction, undefined);
  const err = (k: string) => state?.fieldErrors?.[k];

  return (
    <form
      // Submitted manually so React does not clear the fields when validation fails
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="space-y-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      {initial.id && <input type="hidden" name="id" value={initial.id} />}

      <div>
        <label htmlFor="subtitle" className={labelClass}>Headline</label>
        <input id="subtitle" name="subtitle" defaultValue={initial.subtitle} className={inputClass} />
        <p className={hintClass}>The newsletter&apos;s headline, e.g. &quot;Thankful for What Grows&quot;.</p>
        {err("subtitle") && <p className={errorClass}>{err("subtitle")}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="month" className={labelClass}>Month</label>
          <select id="month" name="month" defaultValue={initial.month} className={inputClass}>
            {MONTHS.map((m, i) => (
              <option key={m} value={i + 1}>{m}</option>
            ))}
          </select>
          {err("month") && <p className={errorClass}>{err("month")}</p>}
        </div>
        <div>
          <label htmlFor="year" className={labelClass}>Year</label>
          <input id="year" name="year" type="number" min={2000} max={2100} defaultValue={initial.year} className={inputClass} />
          {err("year") && <p className={errorClass}>{err("year")}</p>}
        </div>
        <div>
          <label htmlFor="title" className={labelClass}>Series name</label>
          <input id="title" name="title" defaultValue={initial.title} className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>Short description</label>
        <textarea id="description" name="description" rows={3} defaultValue={initial.description} className={inputClass} />
        <p className={hintClass}>One or two sentences shown next to the cover.</p>
        {err("description") && <p className={errorClass}>{err("description")}</p>}
      </div>

      <ImageInput
        name="image"
        label="Cover image"
        folder="newsletters"
        defaultValue={initial.image}
        hint="Landscape photos work best. JPG, PNG or WebP, up to 8 MB."
        error={err("image")}
      />

      <div>
        <label htmlFor="link" className={labelClass}>Mailchimp link</label>
        <input id="link" name="link" type="url" defaultValue={initial.link} placeholder="https://mailchi.mp/…" className={inputClass} />
        {err("link") && <p className={errorClass}>{err("link")}</p>}
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked={initial.published} className="h-4 w-4 accent-[#592AC7]" />
        Show on the website
      </label>

      {state?.error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
      )}

      <div className="flex gap-2">
        <button type="submit" disabled={pending} className={primaryButton}>
          {pending ? "Saving…" : "Save newsletter"}
        </button>
        <Link href="/admin/newsletters" className={secondaryButton}>Cancel</Link>
      </div>
    </form>
  );
}
