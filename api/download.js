import { createReadStream, existsSync } from "fs";
import { basename, join } from "path";
import { verifyDownload } from "./_lib/tokens.js";
import { guidePath } from "./_lib/files.js";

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

  const filePath =
    data.file === "guide"
      ? guidePath()
      : join(process.cwd(), "private", "beats", basename(data.file));

  if (!existsSync(filePath)) {
    res.status(404).json({ error: "The file for this order is not uploaded yet." });
    return;
  }

  const filename = data.file === "guide" ? "the-discipline-blueprint.pdf" : basename(data.file);
  res.setHeader("Content-Type", data.file === "guide" ? "application/pdf" : "application/octet-stream");
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
  createReadStream(filePath).pipe(res);
}
