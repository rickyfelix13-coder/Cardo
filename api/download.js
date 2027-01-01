import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { get } from "@vercel/blob";
import {
  blobPathForDownload,
  contentTypeForFile,
  downloadFileName,
} from "./_lib/files.js";
import { verifyDownload } from "./_lib/tokens.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const token = req.query?.token;
  const data = verifyDownload(token);
  if (!data) {
    res.status(403).json({ error: "This download link is invalid or expired." });
    return;
  }

  const pathname = blobPathForDownload(data.file);
  if (!pathname) {
    res.status(403).json({ error: "This download link is invalid or expired." });
    return;
  }

  let result;
  try {
    result = await get(pathname, { access: "private" });
  } catch (err) {
    console.error("Blob download failed:", err?.message || err);
    res.status(404).json({ error: "The file for this order is not available yet." });
    return;
  }

  if (!result || result.statusCode !== 200 || !result.stream) {
    res.status(404).json({ error: "The file for this order is not available yet." });
    return;
  }

  const filename = downloadFileName(data.file);
  res.setHeader("Content-Type", contentTypeForFile(data.file));
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (result.blob?.size) res.setHeader("Content-Length", String(result.blob.size));

  await pipeline(Readable.fromWeb(result.stream), res);
}
