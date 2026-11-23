"use client";

/** Delete form with a confirmation prompt. */
export default function DeleteButton({
  id,
  action,
  what,
}: {
  id: number;
  action: (fd: FormData) => Promise<void>;
  what: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`Delete this ${what}? This can't be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="rounded-lg px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
        Delete {what}
      </button>
    </form>
  );
}
