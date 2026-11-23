/** Small confirmation banner shown after a redirect (?saved=1 / ?deleted=1). */
export default function Flash({ saved, deleted }: { saved?: string; deleted?: string }) {
  if (!saved && !deleted) return null;
  return (
    <p role="status" className="mb-4 rounded-lg bg-green-50 px-4 py-2 text-sm text-green-800 ring-1 ring-green-200">
      {saved ? "Saved. The website is updated." : "Deleted."}
    </p>
  );
}
