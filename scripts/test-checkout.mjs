import { getBeat, PRICES, beatFileName } from "../api/_lib/catalog.js";
import { beatBlobPath, blobPathForDownload, contentTypeForFile } from "../api/_lib/files.js";
import { signDownload, verifyDownload } from "../api/_lib/tokens.js";

process.env.DOWNLOAD_SECRET = "test-secret";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(getBeat("throw-it-in")?.title === "Throw It In", "known beat");
assert(getBeat("escargo")?.title === "Escargo", "featured beat");
assert(getBeat("not-a-beat") === null, "unknown beat rejected");
assert(PRICES.lease === 29.99, "lease price");
assert(PRICES.exclusive === 149.99, "exclusive price");
assert(PRICES.guide === 14, "guide price");

const token = signDownload({ sessionId: "cs_test_123", file: "throw-it-in-lease.mp3", exp: Date.now() + 10000 });
assert(verifyDownload(token)?.file === "throw-it-in-lease.mp3", "download token verifies");
assert(verifyDownload("bad-token") === null, "bad token rejected");

const slugs = ["escargo", "dirty-strings", "good-cop", "omen", "napalm", "trumpet-flower", "divine", "garden-roses", "coconut-beach", "monte-carlo", "throw-it-in", "plane-site", "need-you", "i-know", "goonies", "comeback", "blue-work", "blow-it-off", "2030-sound", "turkish"];
for (const slug of slugs) {
  assert(beatBlobPath(slug, "lease") === `beats/${slug}-lease.mp3`, `lease path ${slug}`);
  assert(beatBlobPath(slug, "exclusive") === `beats/${slug}-exclusive.zip`, `exclusive path ${slug}`);
  assert(beatFileName(slug, "lease") === `${slug}-lease.mp3`, `lease file ${slug}`);
  assert(blobPathForDownload(`${slug}-lease.mp3`) === `beats/${slug}-lease.mp3`, `download path ${slug}`);
}
assert(blobPathForDownload("guide") === "guide/the-discipline-blueprint.pdf", "guide path");
assert(blobPathForDownload("../secret.mp3") === null, "path traversal rejected");
assert(contentTypeForFile("throw-it-in-lease.mp3") === "audio/mpeg", "mp3 content type");
assert(contentTypeForFile("throw-it-in-exclusive.zip") === "application/zip", "zip content type");

console.log("checkout helpers ok");
