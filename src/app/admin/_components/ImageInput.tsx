"use client";

import { useRef, useState } from "react";
import { uploadImageAction } from "../actions";
import { errorClass, hintClass, labelClass, secondaryButton } from "./styles";

/** Image field: uploads to object storage straight away and keeps the URL in a hidden input. */
export default function ImageInput({
  name,
  label,
  folder,
  defaultValue = "",
  hint,
  error,
}: {
  name: string;
  label: string;
  folder: "blogs" | "newsletters";
  defaultValue?: string;
  hint?: string;
  error?: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setUploadError("");
    const fd = new FormData();
    fd.set("file", file);
    fd.set("folder", folder);
    try {
      const res = await uploadImageAction(fd);
      if (res.error) setUploadError(res.error);
      else setUrl(res.url!);
    } catch {
      setUploadError("Upload failed. The image may be too large (max 8 MB).");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div>
      <span className={labelClass}>{label}</span>
      <input type="hidden" name={name} value={url} />
      <div className="flex flex-wrap items-start gap-4">
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="" className="h-28 w-44 rounded-lg bg-gray-100 object-cover ring-1 ring-black/5" />
        ) : (
          <div className="flex h-28 w-44 items-center justify-center rounded-lg border-2 border-dashed border-gray-300 text-xs text-gray-400">
            No image
          </div>
        )}
        <div className="flex flex-col gap-2">
          <label className={`${secondaryButton} cursor-pointer`}>
            {uploading ? "Uploading…" : url ? "Replace image" : "Upload image"}
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              className="sr-only"
              disabled={uploading}
              onChange={(e) => onFile(e.target.files?.[0])}
            />
          </label>
          {url && (
            <button type="button" onClick={() => setUrl("")} className="text-left text-xs text-gray-500 hover:text-red-600">
              Remove
            </button>
          )}
        </div>
      </div>
      {hint && <p className={hintClass}>{hint}</p>}
      {(uploadError || error) && <p className={errorClass}>{uploadError || error}</p>}
    </div>
  );
}
