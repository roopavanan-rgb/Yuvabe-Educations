import "server-only";
import crypto from "node:crypto";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

// Neon Object Storage (S3-compatible), public_read bucket declared in neon.ts.
// Locally the AWS_* names from `neon env pull` are used. Vercel reserves the
// AWS_* names, so on Vercel the same values are set as NEON_STORAGE_*.
const BUCKET = "media";

function config() {
  const endpoint = process.env.NEON_STORAGE_ENDPOINT || process.env.AWS_ENDPOINT_URL_S3;
  const accessKeyId = process.env.NEON_STORAGE_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.NEON_STORAGE_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY;
  const region = process.env.NEON_STORAGE_REGION || process.env.AWS_REGION || "us-east-2";
  if (!endpoint || !accessKeyId || !secretAccessKey) {
    throw new Error("Object storage is not configured (NEON_STORAGE_* / AWS_* env vars missing)");
  }
  return { endpoint, region, credentials: { accessKeyId, secretAccessKey } };
}

let client: S3Client | null = null;
function s3() {
  if (!client) client = new S3Client({ ...config(), forcePathStyle: true }); // Neon requires path-style
  return client;
}

const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

/** Uploads an image and returns its public URL. Each upload gets a new key, so URLs can be cached forever. */
export async function uploadImage(file: File, folder: "blogs" | "newsletters"): Promise<string> {
  const ext = TYPES[file.type];
  if (!ext) throw new Error("Only JPG, PNG, WebP, GIF or AVIF images can be uploaded.");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("Images must be 8 MB or smaller.");

  const base = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "image";
  const key = `${folder}/${base}-${crypto.randomBytes(4).toString("hex")}.${ext}`;

  await s3().send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: Buffer.from(await file.arrayBuffer()),
      ContentType: file.type,
      CacheControl: "public, max-age=31536000, immutable",
    })
  );
  return `${config().endpoint.replace(/\/$/, "")}/${BUCKET}/${key}`;
}
