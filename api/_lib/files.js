import { head, BlobNotFoundError } from "@vercel/blob";
import { beatFileName, getBeat } from "./catalog.js";

export const GUIDE_BLOB_PATH = "guide/the-discipline-blueprint.pdf";

export function beatBlobPath(slug, tier) {
  const ext = tier === "exclusive" ? "zip" : "mp3";
  return `beats/${slug}-${tier}.${ext}`;
}

export function guideBlobPath() {
  return GUIDE_BLOB_PATH;
}

function missingBlob(err) {
  return err instanceof BlobNotFoundError || err?.name === "BlobNotFoundError";
}

export async function blobReady(pathname) {
  try {
    await head(pathname);
    return true;
  } catch (err) {
    if (missingBlob(err)) return false;
    console.error("Blob lookup failed:", pathname, err?.message || err);
    return false;
  }
}

export async function beatFileReady(slug, tier) {
  if (!getBeat(slug) || (tier !== "lease" && tier !== "exclusive")) return false;
  return blobReady(beatBlobPath(slug, tier));
}

export async function guideFileReady() {
  return blobReady(guideBlobPath());
}

export function blobPathForDownload(file) {
  if (file === "guide") return guideBlobPath();
  if (typeof file !== "string") return null;
  const match = file.match(/^([a-z0-9-]+)-(lease\.mp3|exclusive\.zip)$/);
  if (!match || !getBeat(match[1])) return null;
  const tier = match[2].startsWith("lease") ? "lease" : "exclusive";
  if (beatFileName(match[1], tier) !== file) return null;
  return beatBlobPath(match[1], tier);
}

export function contentTypeForFile(file) {
  if (file === "guide") return "application/pdf";
  if (typeof file === "string" && file.endsWith(".zip")) return "application/zip";
  if (typeof file === "string" && file.endsWith(".mp3")) return "audio/mpeg";
  return "application/octet-stream";
}

export function downloadFileName(file) {
  return file === "guide" ? "the-discipline-blueprint.pdf" : file;
}

export function freeBeatUrl() {
  return process.env.FREE_BEAT_URL || "/downloads/PLACEHOLDER-REPLACE-WITH-FREE-TAGGED-BEAT.txt";
}

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.DELIVERY_FROM_EMAIL);
}
